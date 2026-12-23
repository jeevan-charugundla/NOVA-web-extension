using Microsoft.Win32;

namespace NovaActivityTracker;

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        using var singleInstance = new Mutex(true, @"Local\NovaActivityTracker_SingleInstance", out bool createdNew);
        if (!createdNew)
            return;

        string dataDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "NovaActivityTracker");

        var config = TrackerConfig.LoadOrCreate(Path.Combine(dataDir, "config.json"));
        var store = new ActivityStore(Path.Combine(dataDir, "activity.json"));
        var probe = new WindowsSystemProbe();
        var tracker = new ActivityTrackerService(config, store, probe);

        StartupManager.EnsureAutoStartRegistered();

        using var apiServer = new LocalApiServer(config.Port, tracker);
        apiServer.Start();

        SystemEvents.SessionSwitch += (_, e) =>
        {
            if (e.Reason == SessionSwitchReason.SessionLock)
                tracker.OnSessionLock();
            else if (e.Reason == SessionSwitchReason.SessionUnlock)
                tracker.OnSessionUnlock();
        };

        SystemEvents.PowerModeChanged += (_, e) =>
        {
            if (e.Mode == PowerModes.Suspend)
                tracker.OnSuspend();
            else if (e.Mode == PowerModes.Resume)
                tracker.OnResume();
        };

        SystemEvents.SessionEnding += (_, _) => tracker.OnShutdown();
        Application.ApplicationExit += (_, _) => tracker.OnShutdown();

        using var timer = new System.Windows.Forms.Timer { Interval = 1000 };
        timer.Tick += (_, _) => tracker.Tick();
        timer.Start();

        Application.Run();
    }
}
