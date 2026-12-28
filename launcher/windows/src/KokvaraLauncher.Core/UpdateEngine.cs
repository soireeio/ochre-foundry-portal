using System.IO.Compression;
using System.Net;
using System.Security.Cryptography;
using System.Text.Json;
using System.Text.Json.Serialization;
using NSec.Cryptography;

namespace KokvaraLauncher.Core;

public sealed class UpdateManifest
{
    [JsonPropertyName("schemaVersion")] public int SchemaVersion { get; init; }
    [JsonPropertyName("productId")] public string ProductId { get; init; } = "";
    [JsonPropertyName("channels")] public Dictionary<string, UpdateChannel> Channels { get; init; } = new(StringComparer.OrdinalIgnoreCase);
}
public sealed class UpdateChannel
{
    [JsonPropertyName("latestVersion")] public string? LatestVersion { get; init; }
    [JsonPropertyName("minimumLauncherVersion")] public string? MinimumLauncherVersion { get; init; }
    [JsonPropertyName("platforms")] public Dictionary<string, PlatformRelease> Platforms { get; init; } = new(StringComparer.OrdinalIgnoreCase);
}
public sealed class PlatformRelease
{
    [JsonPropertyName("architecture")] public string Architecture { get; init; } = "";
    [JsonPropertyName("packageType")] public string PackageType { get; init; } = "";
    [JsonPropertyName("asset")] public UpdateAsset? Asset { get; init; }
    [JsonPropertyName("entryExecutable")] public string? EntryExecutable { get; init; }
    [JsonPropertyName("deltaPackages")] public List<UpdateAsset> DeltaPackages { get; init; } = [];
}
public sealed class UpdateAsset
{
    [JsonPropertyName("url")] public string Url { get; init; } = "";
    [JsonPropertyName("fileName")] public string FileName { get; init; } = "";
    [JsonPropertyName("sizeBytes")] public long SizeBytes { get; init; }
    [JsonPropertyName("sha256")] public string Sha256 { get; init; } = "";
}

public static class ManifestRules
{
    public const string ProductId = "kokvara-oath";
    public const string WindowsPlatform = "windows-x64";
    public const long MaximumPackageBytes = 20L * 1024 * 1024 * 1024;

    public static PlatformRelease ValidateWindowsStable(UpdateManifest manifest)
    {
        ArgumentNullException.ThrowIfNull(manifest);
        if (manifest.SchemaVersion != 1) throw new InvalidDataException("Desteklenmeyen manifest şeması.");
        if (manifest.ProductId != ProductId) throw new InvalidDataException("Manifest başka bir ürüne ait.");
        if (!manifest.Channels.TryGetValue("stable", out var channel)) throw new InvalidDataException("Stable kanalı bulunamadı.");
        if (string.IsNullOrWhiteSpace(channel.LatestVersion) || !Version.TryParse(NormalizeVersion(channel.LatestVersion), out _))
            throw new InvalidDataException("Geçerli bir kararlı sürüm yayımlanmamış.");
        if (!channel.Platforms.TryGetValue(WindowsPlatform, out var platform))
            throw new InvalidDataException("Windows x64 paketi bulunamadı.");
        if (!string.Equals(platform.Architecture, "x86_64", StringComparison.OrdinalIgnoreCase) ||
            !string.Equals(platform.PackageType, "full", StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Windows paket türü veya mimarisi desteklenmiyor.");
        if (platform.Asset is null) throw new InvalidDataException("Windows paketi henüz yayımlanmadı.");
        ValidateAsset(platform.Asset);
        if (!string.Equals(Path.GetExtension(platform.Asset.FileName), ".zip", StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Windows tam paketi ZIP biçiminde olmalıdır.");
        if (string.IsNullOrWhiteSpace(platform.EntryExecutable) || !IsSafeRelativePath(platform.EntryExecutable))
            throw new InvalidDataException("Oyun çalıştırılabilir dosya yolu geçersiz.");
        return platform;
    }

    public static void ValidateAsset(UpdateAsset asset)
    {
        if (!Uri.TryCreate(asset.Url, UriKind.Absolute, out var uri) || uri.Scheme != Uri.UriSchemeHttps)
            throw new InvalidDataException("Paket adresi HTTPS olmalıdır.");
        if (string.IsNullOrWhiteSpace(asset.FileName) || asset.FileName.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0 ||
            asset.FileName.Contains('/') || asset.FileName.Contains('\\') || asset.FileName is "." or "..")
            throw new InvalidDataException("Paket dosya adı geçersiz.");
        if (asset.SizeBytes is <= 0 or > MaximumPackageBytes) throw new InvalidDataException("Paket boyutu izin verilen aralıkta değil.");
        if (asset.Sha256.Length != 64 || asset.Sha256.Any(c => !Uri.IsHexDigit(c)))
            throw new InvalidDataException("SHA-256 değeri geçersiz.");
    }

    public static bool IsSafeRelativePath(string path)
    {
        if (string.IsNullOrWhiteSpace(path) || Path.IsPathRooted(path)) return false;
        return path.Replace('\\', '/').Split('/').All(part =>
            part.Length > 0 && part != "." && part != ".." && !part.Contains(':'));
    }

    public static string NormalizeVersion(string version) =>
        version.StartsWith('v') || version.StartsWith('V') ? version[1..] : version;

    public static bool IsNewerVersion(string candidate, string? installed)
    {
        if (!Version.TryParse(NormalizeVersion(candidate), out var next))
            throw new InvalidDataException("Uzak sürüm numarası geçersiz.");
        if (!Version.TryParse(NormalizeVersion(installed ?? "0.0.0"), out var current))
            current = new Version(0, 0, 0);
        return next > current;
    }
}

public sealed class ManifestClient
{
    private const int MaximumManifestBytes = 1024 * 1024;
    private readonly HttpClient _http;
    private readonly Uri _manifestUri;
    private readonly PublicKey _trustedKey;

    public ManifestClient(HttpClient http, Uri manifestUri, byte[] publicKey)
    {
        _http = http ?? throw new ArgumentNullException(nameof(http));
        if (manifestUri.Scheme != Uri.UriSchemeHttps) throw new ArgumentException("Manifest adresi HTTPS olmalıdır.", nameof(manifestUri));
        if (publicKey.Length != 32) throw new ArgumentException("Ed25519 açık anahtarı 32 bayt olmalıdır.", nameof(publicKey));
        _manifestUri = manifestUri;
        _trustedKey = PublicKey.Import(SignatureAlgorithm.Ed25519, publicKey, KeyBlobFormat.RawPublicKey);
    }

    public async Task<UpdateManifest> GetVerifiedManifestAsync(CancellationToken cancellationToken = default)
    {
        using var response = await _http.GetAsync(_manifestUri, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        EnsureHttpsFinalResponse(response);
        if (response.StatusCode == HttpStatusCode.NotFound) throw new InvalidDataException("Güncelleme manifesti henüz yayımlanmadı.");
        response.EnsureSuccessStatusCode();
        var bytes = await ReadBoundedAsync(response.Content, MaximumManifestBytes, cancellationToken);
        using var signatureResponse = await _http.GetAsync(new Uri(_manifestUri.AbsoluteUri + ".sig"), HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        EnsureHttpsFinalResponse(signatureResponse);
        signatureResponse.EnsureSuccessStatusCode();
        var signatureBytes = await ReadBoundedAsync(signatureResponse.Content, 256, cancellationToken);
        byte[] signature;
        try { signature = Convert.FromBase64String(System.Text.Encoding.ASCII.GetString(signatureBytes).Trim()); }
        catch (FormatException ex) { throw new InvalidDataException("Manifest imza dosyası geçersiz.", ex); }
        if (signature.Length != 64 || !SignatureAlgorithm.Ed25519.Verify(_trustedKey, bytes, signature))
            throw new InvalidDataException("Manifest imzası doğrulanamadı; güncelleme güvenlik nedeniyle durduruldu.");
        var manifest = JsonSerializer.Deserialize<UpdateManifest>(bytes)
            ?? throw new InvalidDataException("Manifest içeriği boş veya geçersiz.");
        if (manifest.SchemaVersion != 1 || manifest.ProductId != ManifestRules.ProductId)
            throw new InvalidDataException("Manifest şeması veya ürün kimliği eşleşmiyor.");
        return manifest;
    }

    private static void EnsureHttpsFinalResponse(HttpResponseMessage response)
    {
        if (response.RequestMessage?.RequestUri?.Scheme != Uri.UriSchemeHttps)
            throw new InvalidDataException("HTTPS dışına yönlendirme reddedildi.");
    }

    private static async Task<byte[]> ReadBoundedAsync(HttpContent content, int maximumBytes, CancellationToken token)
    {
        if (content.Headers.ContentLength is long length && length > maximumBytes)
            throw new InvalidDataException("Yanıt boyutu sınırı aşıyor.");
        await using var input = await content.ReadAsStreamAsync(token);
        using var output = new MemoryStream();
        var buffer = new byte[8192];
        while (true)
        {
            var count = await input.ReadAsync(buffer, token);
            if (count == 0) break;
            if (output.Length + count > maximumBytes) throw new InvalidDataException("Yanıt boyutu sınırı aşıyor.");
            output.Write(buffer, 0, count);
        }
        return output.ToArray();
    }
}

public sealed class InstalledGame(string installDirectory)
{
    private const string StateFile = ".kokvara-install.json";
    private readonly string _directory = Path.GetFullPath(installDirectory);

    public async Task<InstallState?> GetStateAsync(CancellationToken token = default)
    {
        var path = Path.Combine(_directory, StateFile);
        if (!File.Exists(path)) return null;
        await using var stream = File.OpenRead(path);
        return await JsonSerializer.DeserializeAsync<InstallState>(stream, cancellationToken: token);
    }

    internal static Task WriteStateAsync(string directory, string version, string executable,
        string? rollbackDirectoryName, CancellationToken token) =>
        File.WriteAllTextAsync(Path.Combine(directory, StateFile),
            JsonSerializer.Serialize(new InstallState(version, executable, rollbackDirectoryName)), token);

    public async Task<bool> ConfirmHealthyAsync(CancellationToken token = default)
    {
        var state = await GetStateAsync(token);
        if (state is null) return false;
        var rollback = ResolveRollbackPath(state);
        if (rollback is not null && Directory.Exists(rollback)) Directory.Delete(rollback, recursive: true);
        await WriteStateAsync(_directory, state.Version, state.EntryExecutable, null, token);
        return true;
    }

    public async Task<bool> RollbackAsync(CancellationToken token = default)
    {
        var state = await GetStateAsync(token);
        if (state is null) return false;
        var backup = ResolveRollbackPath(state);
        if (backup is null || !Directory.Exists(backup)) return false;

        var parent = Directory.GetParent(_directory)?.FullName
            ?? throw new InvalidDataException("Kurulum dizini kök olamaz.");
        var failed = Path.Combine(parent, ".kokvara-failed-" + Guid.NewGuid().ToString("N"));
        var movedCurrent = false;
        try
        {
            if (Directory.Exists(_directory))
            {
                Directory.Move(_directory, failed);
                movedCurrent = true;
            }
            Directory.Move(backup, _directory);
        }
        catch
        {
            if (!Directory.Exists(_directory) && movedCurrent && Directory.Exists(failed))
                Directory.Move(failed, _directory);
            throw;
        }

        if (Directory.Exists(failed)) Directory.Delete(failed, recursive: true);
        return true;
    }

    private string? ResolveRollbackPath(InstallState state)
    {
        var name = state.RollbackDirectoryName;
        if (string.IsNullOrWhiteSpace(name)) return null;
        if (!name.StartsWith(".kokvara-backup-", StringComparison.Ordinal) ||
            name.Contains('/') || name.Contains('\\\\') || Path.GetFileName(name) != name)
            throw new InvalidDataException("Rollback yedek yolu geçersiz.");
        var parent = Directory.GetParent(_directory)?.FullName
            ?? throw new InvalidDataException("Kurulum dizini kök olamaz.");
        var path = Path.GetFullPath(Path.Combine(parent, name));
        if (!string.Equals(Directory.GetParent(path)?.FullName, parent,
            OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
            throw new InvalidDataException("Rollback yedeği kurulum dizininin dışında.");
        return path;
    }
}

public sealed record InstallState(string Version, string EntryExecutable, string? RollbackDirectoryName = null);

public sealed class UpdateInstaller(HttpClient http)
{
    private const long MaximumExpandedBytes = 40L * 1024 * 1024 * 1024;
    private const int MaximumEntries = 100_000;

    public async Task InstallFullPackageAsync(UpdateAsset asset, string version, string installDirectory,
        string entryExecutable, IProgress<double>? progress = null, CancellationToken token = default)
    {
        ManifestRules.ValidateAsset(asset);
        if (!ManifestRules.IsSafeRelativePath(entryExecutable)) throw new InvalidDataException("Oyun EXE yolu geçersiz.");
        if (!Version.TryParse(ManifestRules.NormalizeVersion(version), out _)) throw new InvalidDataException("Sürüm numarası geçersiz.");
        var target = Path.GetFullPath(installDirectory);
        var parent = Directory.GetParent(target)?.FullName ?? throw new InvalidDataException("Kurulum dizini kök olamaz.");
        Directory.CreateDirectory(parent);
        var stage = Path.Combine(parent, ".kokvara-stage-" + Guid.NewGuid().ToString("N"));
        var backup = Path.Combine(parent, ".kokvara-backup-" + DateTime.UtcNow.ToString("yyyyMMddHHmmss") + "-" + Guid.NewGuid().ToString("N"));
        var archive = Path.Combine(parent, ".kokvara-download-" + Guid.NewGuid().ToString("N") + ".zip");
        try
        {
            await DownloadAndVerifyAsync(asset, archive, progress, token);
            Directory.CreateDirectory(stage);
            ExtractSafely(archive, stage);
            var exe = Path.GetFullPath(Path.Combine(stage, entryExecutable));
            EnsureInside(stage, exe);
            if (!File.Exists(exe)) throw new InvalidDataException("ZIP içinde oyun EXE dosyası bulunamadı.");
            if (File.Exists(target)) throw new InvalidDataException("Kurulum hedefi bir dosya; güvenli kurulum yapılamaz.");
            var rollbackName = Directory.Exists(target) ? Path.GetFileName(backup) : null;
            await InstalledGame.WriteStateAsync(stage, version, entryExecutable, rollbackName, token);
            var movedOld = false;
            try
            {
                if (Directory.Exists(target)) { Directory.Move(target, backup); movedOld = true; }
                Directory.Move(stage, target);
            }
            catch
            {
                if (!Directory.Exists(target) && movedOld && Directory.Exists(backup)) Directory.Move(backup, target);
                throw;
            }
            // The previous version is retained for manual rollback.
        }
        finally
        {
            if (File.Exists(archive)) File.Delete(archive);
            if (Directory.Exists(stage)) Directory.Delete(stage, true);
        }
    }

    private async Task DownloadAndVerifyAsync(UpdateAsset asset, string destination, IProgress<double>? progress, CancellationToken token)
    {
        using var response = await http.GetAsync(asset.Url, HttpCompletionOption.ResponseHeadersRead, token);
        EnsureHttpsFinalResponse(response);
        response.EnsureSuccessStatusCode();
        await using (var input = await response.Content.ReadAsStreamAsync(token))
        await using (var output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write, FileShare.None, 131072, true))
        {
            var buffer = new byte[131072];
            long received = 0;
            while (true)
            {
                var count = await input.ReadAsync(buffer, token);
                if (count == 0) break;
                received += count;
                if (received > asset.SizeBytes) throw new InvalidDataException("İndirilen paket beklenen boyutu aştı.");
                await output.WriteAsync(buffer.AsMemory(0, count), token);
                progress?.Report((double)received / asset.SizeBytes);
            }
            await output.FlushAsync(token);
            if (received != asset.SizeBytes) throw new InvalidDataException("Paket boyutu manifest ile eşleşmiyor.");
        }
        await using var file = File.OpenRead(destination);
        var hash = Convert.ToHexString(await SHA256.HashDataAsync(file, token));
        if (!CryptographicOperations.FixedTimeEquals(Convert.FromHexString(hash), Convert.FromHexString(asset.Sha256)))
            throw new InvalidDataException("Paket SHA-256 doğrulamasından geçemedi.");
    }

    private static void EnsureHttpsFinalResponse(HttpResponseMessage response)
    {
        if (response.RequestMessage?.RequestUri?.Scheme != Uri.UriSchemeHttps)
            throw new InvalidDataException("HTTPS dışına yönlendirme reddedildi.");
    }

    private static void ExtractSafely(string archivePath, string destination)
    {
        var root = Path.GetFullPath(destination);
        long expanded = 0;
        using var zip = ZipFile.OpenRead(archivePath);
        if (zip.Entries.Count > MaximumEntries) throw new InvalidDataException("ZIP dosya sayısı sınırı aşıyor.");
        foreach (var entry in zip.Entries)
        {
            var relative = entry.FullName.Replace('\\', '/');
            var isDirectory = relative.EndsWith('/');
            var normalized = isDirectory ? relative.TrimEnd('/') : relative;
            if (relative.StartsWith('/') || !ManifestRules.IsSafeRelativePath(normalized))
                throw new InvalidDataException("ZIP path traversal içeriyor.");
            expanded = checked(expanded + entry.Length);
            if (expanded > MaximumExpandedBytes) throw new InvalidDataException("Açılan paket boyutu sınırı aşıyor.");
            var path = Path.GetFullPath(Path.Combine(root, normalized.Replace('/', Path.DirectorySeparatorChar)));
            EnsureInside(root, path);
            if (isDirectory) { Directory.CreateDirectory(path); continue; }
            Directory.CreateDirectory(Path.GetDirectoryName(path)!);
            entry.ExtractToFile(path, overwrite: false);
        }
    }

    private static void EnsureInside(string root, string candidate)
    {
        var prefix = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
        if (!Path.GetFullPath(candidate).StartsWith(prefix,
            OperatingSystem.IsWindows() ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal))
            throw new InvalidDataException("ZIP dosya yolu hedef klasörün dışına çıkıyor.");
    }
}
