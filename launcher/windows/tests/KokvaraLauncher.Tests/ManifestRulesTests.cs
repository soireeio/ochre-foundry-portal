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
