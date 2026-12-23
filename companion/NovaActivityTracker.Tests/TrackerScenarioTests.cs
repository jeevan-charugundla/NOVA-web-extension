using NovaActivityTracker;
using Xunit;

namespace NovaActivityTracker.Tests;

internal sealed class FakeProbe : ISystemProbe
{
    public DateTime Now { get; set; } = new DateTime(2026, 12, 23, 10, 0, 0);
    public int IdleSeconds { get; set; }
    public string? ForegroundProcess { get; set; } = "explorer";
    public bool ChromeOpen { get; set; }

    public int GetIdleSeconds() => IdleSeconds;
    public string? GetForegroundProcessName() => ForegroundProcess;
    public bool IsChromeWindowOpen() => ChromeOpen;

    public void AdvanceSeconds(int s) => Now = Now.AddSeconds(s);
}

public sealed class TrackerScenarioTests : IDisposable
{
    private readonly string _tempDir;
    private readonly string _dbPath;
    private readonly TrackerConfig _config;
    private readonly FakeProbe _probe;

    public TrackerScenarioTests()
    {
        _tempDir = Path.Combine(Path.GetTempPath(), "NovaTrackerTests_" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(_tempDir);
        _dbPath = Path.Combine(_tempDir, "activity.json");
        _config = new TrackerConfig();
        _probe = new FakeProbe();
    }

    public void Dispose()
    {
        try { Directory.Delete(_tempDir, true); } catch { }
    }

    private static void Step(ActivityTrackerService svc, FakeProbe probe, int seconds)
    {
        for (int i = 0; i < seconds; i++)
        {
            probe.AdvanceSeconds(1);
            svc.Tick();
        }
    }

    [Fact]
    public void Scenario1_And_9_WindowsStarts_And_Restarts_PersistsHistory()
    {
        var store1 = new ActivityStore(_dbPath);
        var svc1 = new ActivityTrackerService(_config, store1, _probe);

        _probe.ForegroundProcess = "Code";
        _probe.ChromeOpen = true;
        Step(svc1, _probe, 10);
        svc1.OnShutdown();

        // Simulate Windows restart (new store + service loading same file)
        var store2 = new ActivityStore(_dbPath);
        var svc2 = new ActivityTrackerService(_config, store2, _probe);
        Step(svc2, _probe, 5);

        var day = store2.GetOrCreateDay(_probe.Now);
        Assert.Equal(15, day.TotalActiveSeconds);
        Assert.Equal(15, day.CodingSeconds);
        Assert.Equal(15, day.BrowserSeconds);
    }

    [Fact]
    public void Scenario2_And_3_ChromeOpens_And_ClosesWhileOtherAppsRemainOpen()
    {
        var store = new ActivityStore(_dbPath);
        var svc = new ActivityTrackerService(_config, store, _probe);

        // Chrome opens
        _probe.ChromeOpen = true;
        _probe.ForegroundProcess = "chrome";
        Step(svc, _probe, 8);

        // Chrome closes while another app (explorer) remains open
        _probe.ChromeOpen = false;
        _probe.ForegroundProcess = "explorer";
        Step(svc, _probe, 6);

        var day = store.GetOrCreateDay(_probe.Now);
        Assert.Equal(14, day.TotalActiveSeconds);
        Assert.Equal(8, day.BrowserSeconds);
        Assert.Equal(0, day.CodingSeconds);
        Assert.False(svc.ChromeRunning);
    }

    [Fact]
    public void Scenario4_VsCodeOpens_TracksCodingOnlyWhenForegroundAndNotIdle()
    {
        var store = new ActivityStore(_dbPath);
        var svc = new ActivityTrackerService(_config, store, _probe);

        _probe.ForegroundProcess = "Code";
        Step(svc, _probe, 12);

        _probe.ForegroundProcess = "Spotify";
        Step(svc, _probe, 5);

        var day = store.GetOrCreateDay(_probe.Now);
        Assert.Equal(17, day.TotalActiveSeconds);
        Assert.Equal(12, day.CodingSeconds);
    }

    [Fact]
    public void Scenario5_LaptopBecomesIdle_StopsAtFiveMinutes_AndResumesOnActivity()
    {
        var store = new ActivityStore(_dbPath);
        var svc = new ActivityTrackerService(_config, store, _probe);

        _probe.ForegroundProcess = "Code";
        _probe.IdleSeconds = 0;
        Step(svc, _probe, 5);

        // Idle >= 300 seconds
        _probe.IdleSeconds = 300;
        Step(svc, _probe, 10);
        Assert.Equal("Idle", svc.CurrentStatus);
        Assert.False(svc.IsTracking);

        // User becomes active again
        _probe.IdleSeconds = 0;
        Step(svc, _probe, 4);
        Assert.Equal("Active", svc.CurrentStatus);
        Assert.True(svc.IsTracking);

        var day = store.GetOrCreateDay(_probe.Now);
        Assert.Equal(9, day.TotalActiveSeconds);
        Assert.Equal(9, day.CodingSeconds);
    }

    [Fact]
    public void Scenario6_LaptopLocks_And_Unlocks()
    {
        var store = new ActivityStore(_dbPath);
        var svc = new ActivityTrackerService(_config, store, _probe);

        _probe.ForegroundProcess = "WindowsTerminal";
        Step(svc, _probe, 6);

        svc.OnSessionLock();
        Step(svc, _probe, 10);
        Assert.Equal("Locked", svc.CurrentStatus);

        svc.OnSessionUnlock();
        Step(svc, _probe, 4);
        Assert.Equal("Active", svc.CurrentStatus);

        var day = store.GetOrCreateDay(_probe.Now);
        Assert.Equal(10, day.TotalActiveSeconds);
        Assert.Equal(10, day.CodingSeconds);
    }

    [Fact]
    public void Scenario7_And_8_LaptopSleeps_And_Wakes_DiscardsSleepGap()
    {
        var store = new ActivityStore(_dbPath);
        var svc = new ActivityTrackerService(_config, store, _probe);

        _probe.ForegroundProcess = "devenv";
        Step(svc, _probe, 5);

        svc.OnSuspend();
        // Simulate 2 hours of sleep
        _probe.Now = _probe.Now.AddHours(2);
        svc.Tick();
        Assert.Equal("Sleeping", svc.CurrentStatus);

        svc.OnResume();
        Step(svc, _probe, 3);
        Assert.Equal("Active", svc.CurrentStatus);

        var day = store.GetOrCreateDay(_probe.Now);
        Assert.Equal(8, day.TotalActiveSeconds);
        Assert.Equal(8, day.CodingSeconds);
    }

    [Fact]
    public void MidnightTransition_SplitsDailyTotalsCleanly()
    {
        var store = new ActivityStore(_dbPath);
        _probe.Now = new DateTime(2026, 12, 23, 23, 59, 55);
        var svc = new ActivityTrackerService(_config, store, _probe);

        _probe.ForegroundProcess = "Code";
        Step(svc, _probe, 10); // 5s on Dec 23, 5s on Dec 24

        var dec23 = store.GetOrCreateDay(new DateTime(2026, 12, 23));
        var dec24 = store.GetOrCreateDay(new DateTime(2026, 12, 24));

        Assert.Equal(4, dec23.TotalActiveSeconds);
        Assert.Equal(6, dec24.TotalActiveSeconds);
    }
}
