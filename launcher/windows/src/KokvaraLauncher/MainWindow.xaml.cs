using System.Diagnostics;
using System.Windows;
using Microsoft.Win32;
using KokvaraLauncher.Core;

namespace OchreFoundry.KokvaraLauncher;

public partial class MainWindow : Window
{
    private const string ManifestUrl = "https://kokvara-oath.pages.dev/data/update-manifest.json";
    // Intentionally empty until the owner creates and securely stores the release-signing key.
    // Embed its 32-byte Ed25519 public key here before enabling production updates.
    private const string TrustedManifestPublicKeyBase64 = "";
    private static readonly Version LauncherVersion = new(0, 1, 0);
    private readonly HttpClient _http = new() { Timeout = TimeSpan.FromMinutes(30) };
    private PlatformRelease? _pendingRelease;
    private string _pendingVersion = "";
    private string _entryExecutable = "KokvaraOath.exe";
    private bool _updateAvailable;

    public MainWindow()
    {
        InitializeComponent();
        InstallPathText.Text = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "OchreFoundry", "Games", "KOKVARA OATH");
        RefreshInstalledVersion();
        StatusText.Text = "Başlatıcı hazır. İlk resmî Windows paketi yayımlandığında güncelleme denetimi etkinleşecek.";
    }

    private async void CheckUpdates_Click(object sender, RoutedEventArgs e)
    {
        SetBusy(true);
        try
        {
            if (string.IsNullOrWhiteSpace(TrustedManifestPublicKeyBase64))
                throw new InvalidOperationException("Güvenilir yayın anahtarı henüz gömülmedi. İmza anahtarı kurulmadan indirme ve kurulum kilitlidir.");
            var client = new ManifestClient(_http, new Uri(ManifestUrl), Convert.FromBase64String(TrustedManifestPublicKeyBase64));
            var manifest = await client.GetVerifiedManifestAsync();
            var channel = manifest.Channels["stable"];
            if (channel.MinimumLauncherVersion is not null)
            {
                if (!Version.TryParse(ManifestRules.NormalizeVersion(channel.MinimumLauncherVersion), out var minimum))
                    throw new InvalidDataException("Minimum launcher sürümü geçersiz.");
                if (LauncherVersion < minimum) throw new InvalidOperationException("Bu sürüm daha yeni bir Ochre Launcher gerektiriyor.");
            }
            var platform = ManifestRules.ValidateWindowsStable(manifest);
            var installed = await new InstalledGame(InstallPathText.Text).GetStateAsync();
            _pendingVersion = channel.LatestVersion!;
            _pendingRelease = platform;
            _entryExecutable = platform.EntryExecutable!;
            _updateAvailable = ManifestRules.IsNewerVersion(_pendingVersion, installed?.Version);
            StatusText.Text = _updateAvailable ? $"Yeni sürüm hazır: {_pendingVersion}. Kurulum için Güncelle / Yükle seçeneğini kullan." : "Oyun güncel.";
            VersionText.Text = $"Yüklü sürüm: {installed?.Version ?? "yok"}  •  Son sürüm: {_pendingVersion}";
            InstallButton.IsEnabled = _updateAvailable;
        }
        catch (Exception ex)
        {
            _pendingRelease = null;
            _updateAvailable = false;
            InstallButton.IsEnabled = false;
            StatusText.Text = ex.Message;
        }
        finally { SetBusy(false); }
    }

    private async void InstallUpdate_Click(object sender, RoutedEventArgs e)
    {
        if (!_updateAvailable || _pendingRelease?.Asset is null || string.IsNullOrWhiteSpace(_pendingRelease.EntryExecutable)) return;
        SetBusy(true);
        DownloadProgress.Visibility = Visibility.Visible;
        DownloadProgress.Value = 0;
        try
        {
            var progress = new Progress<double>(value => DownloadProgress.Value = Math.Clamp(value * 100, 0, 100));
            await new UpdateInstaller(_http).InstallFullPackageAsync(_pendingRelease.Asset, _pendingVersion,
                InstallPathText.Text, _pendingRelease.EntryExecutable, progress);
            _updateAvailable = false;
            StatusText.Text = $"KOKVARA OATH {_pendingVersion} doğrulandı ve kuruldu.";
            RefreshInstalledVersion();
        }
        catch (Exception ex) { StatusText.Text = $"Kurulum tamamlanamadı. Mevcut kurulum korunmalı. Ayrıntı: {ex.Message}"; }
        finally { DownloadProgress.Visibility = Visibility.Collapsed; SetBusy(false); }
    }

    private void Launch_Click(object sender, RoutedEventArgs e)
    {
        if (!ManifestRules.IsSafeRelativePath(_entryExecutable)) { StatusText.Text = "Oyun EXE yolu güvenli değil."; return; }
        var executable = Path.GetFullPath(Path.Combine(InstallPathText.Text, _entryExecutable));
        if (!File.Exists(executable)) { StatusText.Text = "Oyun dosyası bulunamadı. Önce doğrulanmış bir Windows sürümü yüklenmeli."; return; }
        try { Process.Start(new ProcessStartInfo(executable) { WorkingDirectory = Path.GetDirectoryName(executable)!, UseShellExecute = true }); }
        catch (Exception ex) { StatusText.Text = $"Oyun başlatılamadı: {ex.Message}"; }
    }

    private void Browse_Click(object sender, RoutedEventArgs e)
    {
        var initial = Directory.Exists(InstallPathText.Text) ? InstallPathText.Text : Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        var dialog = new OpenFolderDialog { Title = "KOKVARA OATH kurulum klasörünü seçin", InitialDirectory = initial };
        if (dialog.ShowDialog(this) == true) { InstallPathText.Text = dialog.FolderName; RefreshInstalledVersion(); }
    }

    private async void RefreshInstalledVersion()
    {
        try
        {
            var state = await new InstalledGame(InstallPathText.Text).GetStateAsync();
            if (state is not null && ManifestRules.IsSafeRelativePath(state.EntryExecutable)) _entryExecutable = state.EntryExecutable;
            VersionText.Text = $"Yüklü sürüm: {state?.Version ?? "bulunamadı"}";
            LaunchButton.IsEnabled = File.Exists(Path.Combine(InstallPathText.Text, _entryExecutable));
        }
        catch { VersionText.Text = "Yüklü sürüm: okunamadı"; LaunchButton.IsEnabled = false; }
    }

    private void SetBusy(bool busy)
    {
        CheckButton.IsEnabled = !busy;
        InstallButton.IsEnabled = !busy && _updateAvailable;
        BrowseButton.IsEnabled = !busy;
        LaunchButton.IsEnabled = !busy && File.Exists(Path.Combine(InstallPathText.Text, _entryExecutable));
    }
}
