using System.IO.Compression;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using KokvaraLauncher.Core;
using Xunit;

namespace KokvaraLauncher.Tests;

public sealed class ManifestRulesTests
{
    [Fact]
    public void RejectsManifestForDifferentProduct()
    {
        var valid = CreateManifest();
        var manifest = new UpdateManifest { SchemaVersion = valid.SchemaVersion, ProductId = "other-game", Channels = valid.Channels };
        Assert.Throws<InvalidDataException>(() => ManifestRules.ValidateWindowsStable(manifest));
    }

    [Fact]
    public void RejectsHttpPackageUrl() =>
        Assert.Throws<InvalidDataException>(() => ManifestRules.ValidateWindowsStable(CreateManifest(url: "http://example.test/game.zip")));

    [Fact]
    public void RejectsInvalidSha256() =>
        Assert.Throws<InvalidDataException>(() => ManifestRules.ValidateWindowsStable(CreateManifest(hash: "bad")));

    [Fact]
    public void RejectsTraversalExecutablePath() =>
        Assert.Throws<InvalidDataException>(() => ManifestRules.ValidateWindowsStable(CreateManifest(executable: "../outside.exe")));

    [Fact]
    public void RejectsMissingPublishedPackage()
    {
        var manifest = new UpdateManifest
        {
            SchemaVersion = 1,
            ProductId = ManifestRules.ProductId,
            Channels = new Dictionary<string, UpdateChannel> { ["stable"] = new() { LatestVersion = null } }
        };
        Assert.Throws<InvalidDataException>(() => ManifestRules.ValidateWindowsStable(manifest));
    }

    [Fact]
    public void ComparesVersionsWithoutDowngrading()
    {
        Assert.True(ManifestRules.IsNewerVersion("1.2.0", "1.1.9"));
        Assert.False(ManifestRules.IsNewerVersion("1.1.9", "1.2.0"));
        Assert.False(ManifestRules.IsNewerVersion("1.2.0", "1.2.0"));
    }

    [Theory]
    [InlineData("../escape.exe", false)]
    [InlineData("C:/escape.exe", false)]
    [InlineData("bin/KokvaraOath.exe", true)]
    public void ValidatesRelativePaths(string path, bool expected) =>
        Assert.Equal(expected, ManifestRules.IsSafeRelativePath(path));

    [Fact]
    public async Task RetainsPreviousInstallUntilHealthConfirmationAndCanRollback()
    {
        var root = Path.Combine(Path.GetTempPath(), "kokvara-launcher-test-" + Guid.NewGuid().ToString("N"));
        var target = Path.Combine(root, "KOKVARA OATH");
        Directory.CreateDirectory(target);
        await File.WriteAllTextAsync(Path.Combine(target, "KokvaraOath.exe"), "old-build");
        try
        {
            var package = CreatePackage("KokvaraOath.exe", "new-build");
            using var http = new HttpClient(new StaticPackageHandler(package));
            await new UpdateInstaller(http).InstallFullPackageAsync(
                CreateAsset(package), "1.0.0", target, "KokvaraOath.exe");

            Assert.Equal("new-build", await File.ReadAllTextAsync(Path.Combine(target, "KokvaraOath.exe")));
            var installed = new InstalledGame(target);
            var state = await installed.GetStateAsync();
            Assert.NotNull(state!.RollbackDirectoryName);
            Assert.StartsWith(".kokvara-backup-", state!.RollbackDirectoryName!);
            Assert.True(await installed.RollbackAsync());
            Assert.Equal("old-build", await File.ReadAllTextAsync(Path.Combine(target, "KokvaraOath.exe")));
        }
        finally
        {
            if (Directory.Exists(root)) Directory.Delete(root, recursive: true);
        }
    }

    [Fact]
    public async Task HealthConfirmationDeletesRollbackBackup()
    {
        var root = Path.Combine(Path.GetTempPath(), "kokvara-launcher-test-" + Guid.NewGuid().ToString("N"));
        var target = Path.Combine(root, "KOKVARA OATH");
        Directory.CreateDirectory(target);
        await File.WriteAllTextAsync(Path.Combine(target, "KokvaraOath.exe"), "old-build");
        try
        {
            var package = CreatePackage("KokvaraOath.exe", "new-build");
            using var http = new HttpClient(new StaticPackageHandler(package));
            await new UpdateInstaller(http).InstallFullPackageAsync(
                CreateAsset(package), "1.0.0", target, "KokvaraOath.exe");

            var installed = new InstalledGame(target);
            var state = await installed.GetStateAsync();
            var backup = Path.Combine(root, state!.RollbackDirectoryName!);
            Assert.True(Directory.Exists(backup));
            Assert.True(await installed.ConfirmHealthyAsync());
            Assert.False(Directory.Exists(backup));
            Assert.Null((await installed.GetStateAsync())!.RollbackDirectoryName);
            Assert.False(await installed.RollbackAsync());
        }
        finally
        {
            if (Directory.Exists(root)) Directory.Delete(root, recursive: true);
        }
    }

    [Fact]
    public async Task InvalidPackageLeavesExistingInstallUntouched()
    {
        var root = Path.Combine(Path.GetTempPath(), "kokvara-launcher-test-" + Guid.NewGuid().ToString("N"));
        var target = Path.Combine(root, "KOKVARA OATH");
        Directory.CreateDirectory(target);
        await File.WriteAllTextAsync(Path.Combine(target, "KokvaraOath.exe"), "old-build");
        try
        {
            var package = CreatePackage("unexpected.exe", "wrong-build");
            using var http = new HttpClient(new StaticPackageHandler(package));
            await Assert.ThrowsAsync<InvalidDataException>(() =>
                new UpdateInstaller(http).InstallFullPackageAsync(
                    CreateAsset(package), "1.0.0", target, "KokvaraOath.exe"));
            Assert.Equal("old-build", await File.ReadAllTextAsync(Path.Combine(target, "KokvaraOath.exe")));
        }
        finally
        {
            if (Directory.Exists(root)) Directory.Delete(root, recursive: true);
        }
    }

    private static byte[] CreatePackage(string entryName, string content)
    {
        using var stream = new MemoryStream();
        using (var archive = new ZipArchive(stream, ZipArchiveMode.Create, leaveOpen: true))
        {
            var entry = archive.CreateEntry(entryName, CompressionLevel.Fastest);
            using var writer = new StreamWriter(entry.Open(), Encoding.UTF8);
            writer.Write(content);
        }
        return stream.ToArray();
    }

    private static UpdateAsset CreateAsset(byte[] package) => new()
    {
        Url = "https://downloads.example.test/kokvara-windows.zip",
        FileName = "kokvara-windows.zip",
        SizeBytes = package.Length,
        Sha256 = Convert.ToHexString(SHA256.HashData(package)).ToLowerInvariant()
    };

    private sealed class StaticPackageHandler(byte[] package) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken) =>
            Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
            {
                RequestMessage = request,
                Content = new ByteArrayContent(package)
            });
    }

    private static UpdateManifest CreateManifest(string url = "https://example.test/game.zip",
        string hash = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
        string executable = "KokvaraOath.exe") =>
        new()
        {
            SchemaVersion = 1,
            ProductId = ManifestRules.ProductId,
            Channels = new Dictionary<string, UpdateChannel>
            {
                ["stable"] = new()
                {
                    LatestVersion = "1.0.0",
                    Platforms = new Dictionary<string, PlatformRelease>
                    {
                        [ManifestRules.WindowsPlatform] = new()
                        {
                            Architecture = "x86_64",
                            PackageType = "full",
                            EntryExecutable = executable,
                            Asset = new UpdateAsset { Url = url, FileName = "kokvara-win-x64.zip", SizeBytes = 1024, Sha256 = hash }
                        }
                    }
                }
            }
        };
}
