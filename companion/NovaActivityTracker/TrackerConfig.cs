using System.Text.Json;

namespace NovaActivityTracker;

public sealed class TrackerConfig
{
    public int Port { get; set; } = 47821;
    public int IdleThresholdSeconds { get; set; } = 300; // 5 minutes
    public HashSet<string> CodingProcesses { get; set; } = new(StringComparer.OrdinalIgnoreCase)
    {
        "Code",             // Visual Studio Code
        "devenv",           // Visual Studio
        "studio64",         // Android Studio
        "idea64",           // IntelliJ IDEA
        "webstorm64",       // WebStorm
        "pycharm64",        // PyCharm
        "WindowsTerminal",  // Windows Terminal
        "rider64",          // JetBrains Rider
        "goland64",         // GoLand
        "clion64",          // CLion
        "Cursor",           // Cursor
        "Windsurf",         // Windsurf
        "Zed"               // Zed
    };

    public bool IsCodingProcess(string? processName)
    {
        if (string.IsNullOrWhiteSpace(processName)) return false;
        return CodingProcesses.Contains(processName.Trim());
    }

    public static TrackerConfig LoadOrCreate(string configPath)
    {
        try
        {
            if (File.Exists(configPath))
            {
                var json = File.ReadAllText(configPath);
                var cfg = JsonSerializer.Deserialize<TrackerConfig>(json);
                if (cfg != null)
                {
                    cfg.CodingProcesses = new HashSet<string>(cfg.CodingProcesses, StringComparer.OrdinalIgnoreCase);
                    return cfg;
                }
            }
        }
        catch { }

        var fresh = new TrackerConfig();
        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(configPath)!);
            File.WriteAllText(configPath, JsonSerializer.Serialize(fresh, new JsonSerializerOptions { WriteIndented = true }));
        }
        catch { }
        return fresh;
    }
}
