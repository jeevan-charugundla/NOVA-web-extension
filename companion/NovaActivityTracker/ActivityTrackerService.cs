using System.Diagnostics;

namespace NovaActivityTracker;

public interface ISystemProbe
{
    DateTime Now { get; }
    int GetIdleSeconds();
    string? GetForegroundProcessName();
    bool IsChromeWindowOpen();
}

public sealed class WindowsSystemProbe : ISystemProbe
{
    public DateTime Now => DateTime.Now;
    public int GetIdleSeconds() => NativeMethods.GetIdleSeconds();
    public string? GetForegroundProcessName() => NativeMethods.GetForegroundProcessName();

    public bool IsChromeWindowOpen()
    {
        try
        {
            var procs = Process.GetProcessesByName("chrome");
            try
            {
                foreach (var p in procs)
                {
                    if (p.MainWindowHandle != IntPtr.Zero)
                        return true;
                }
                return false;
            }
            finally
            {
                foreach (var p in procs) p.Dispose();
            }
        }
        catch
        {
            return false;
        }
    }
}

public sealed class ActivityTrackerService
{
    private readonly TrackerConfig _config;
    private readonly ActivityStore _store;
    private readonly ISystemProbe _probe;
    private DateTime _lastTickTime;
    private int _ticksSinceSave;

    public bool IsLocked { get; private set; }
    public bool IsSuspended { get; private set; }
    public bool IsShuttingDown { get; private set; }

    public string CurrentStatus { get; private set; } = "Active";
    public bool IsTracking { get; private set; }
    public string? ForegroundApp { get; private set; }
    public bool IsCodingApp { get; private set; }
    public bool ChromeRunning { get; private set; }
    public int IdleSeconds { get; private set; }

    public ActivityTrackerService(TrackerConfig config, ActivityStore store, ISystemProbe probe)
    {
        _config = config;
        _store = store;
        _probe = probe;
        _lastTickTime = _probe.Now;
    }

    public void OnSessionLock()
    {
        IsLocked = true;
        CurrentStatus = "Locked";
        IsTracking = false;
        _store.Save();
    }

    public void OnSessionUnlock()
    {
        IsLocked = false;
        _lastTickTime = _probe.Now;
    }

    public void OnSuspend()
    {
        IsSuspended = true;
        CurrentStatus = "Sleeping";
        IsTracking = false;
        _store.Save();
    }

    public void OnResume()
    {
        IsSuspended = false;
        _lastTickTime = _probe.Now;
    }

    public void OnShutdown()
    {
        IsShuttingDown = true;
        CurrentStatus = "Stopped";
        IsTracking = false;
        _store.Save();
    }

    public void Tick()
    {
        DateTime now = _probe.Now;
        double rawDelta = (now - _lastTickTime).TotalSeconds;
        _lastTickTime = now;

        // Prevent duplicate counting or sleep-gap inflation: cap single tick at 1-3 seconds.
        int elapsedSeconds = rawDelta is >= 0.5 and <= 3.5 ? (int)Math.Round(rawDelta) : 1;

        IdleSeconds = _probe.GetIdleSeconds();
        ForegroundApp = _probe.GetForegroundProcessName();
        IsCodingApp = _config.IsCodingProcess(ForegroundApp);
        ChromeRunning = _probe.IsChromeWindowOpen();

        if (IsShuttingDown)
        {
            CurrentStatus = "Stopped";
            IsTracking = false;
            return;
        }

        if (IsSuspended)
        {
            CurrentStatus = "Sleeping";
            IsTracking = false;
            return;
        }

        if (IsLocked)
        {
            CurrentStatus = "Locked";
            IsTracking = false;
            return;
        }

        if (IdleSeconds >= _config.IdleThresholdSeconds)
        {
            CurrentStatus = "Idle";
            IsTracking = false;
            return;
        }

        CurrentStatus = "Active";
        IsTracking = true;

        // Discard large gaps (e.g., after sleep/wake before Resume event settles)
        if (rawDelta <= 5.0)
        {
            _store.RecordTick(now, elapsedSeconds, ForegroundApp, IsCodingApp, ChromeRunning);
        }

        _ticksSinceSave++;
        if (_ticksSinceSave >= 15)
        {
            _ticksSinceSave = 0;
            _store.Save();
        }
    }

    public object GetApiSnapshot() =>
        _store.GetSnapshot(_probe.Now, CurrentStatus, IsTracking, ForegroundApp, IsCodingApp, ChromeRunning, IdleSeconds);
}
