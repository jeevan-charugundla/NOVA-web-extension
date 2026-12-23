using Microsoft.Win32;

namespace NovaActivityTracker;

internal static class StartupManager
{
    private const string RunKeyPath = @"Software\Microsoft\Windows\CurrentVersion\Run";
    private const string AppName = "NovaActivityTracker";

    internal static void EnsureAutoStartRegistered()
    {
        try
        {
            string? exePath = Environment.ProcessPath;
            if (string.IsNullOrWhiteSpace(exePath) || !File.Exists(exePath))
                return;

            // Only register the compiled companion executable, not dotnet.exe host
            if (Path.GetFileNameWithoutExtension(exePath).Equals("dotnet", StringComparison.OrdinalIgnoreCase))
                return;

            using var key = Registry.CurrentUser.OpenSubKey(RunKeyPath, writable: true);
            if (key == null) return;

            string desired = $"\"{exePath}\"";
            var existing = key.GetValue(AppName) as string;
            if (!string.Equals(existing, desired, StringComparison.OrdinalIgnoreCase))
            {
                key.SetValue(AppName, desired);
            }
        }
        catch { }
    }
}
