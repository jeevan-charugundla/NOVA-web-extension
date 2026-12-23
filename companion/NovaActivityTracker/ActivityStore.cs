using System.Text.Json;

namespace NovaActivityTracker;

public sealed class DailyActivity
{
    public string Date { get; set; } = string.Empty;
    public long TotalActiveSeconds { get; set; }
    public long CodingSeconds { get; set; }
    public long BrowserSeconds { get; set; }
    public long[] HourlyActiveSeconds { get; set; } = new long[24];
    public long[] HourlyCodingSeconds { get; set; } = new long[24];
    public Dictionary<string, long> AppSeconds { get; set; } = new(StringComparer.OrdinalIgnoreCase);
}

public sealed class ActivityDatabase
{
    public DateTimeOffset LastSavedUtc { get; set; } = DateTimeOffset.UtcNow;
    public Dictionary<string, DailyActivity> Days { get; set; } = new();
}

public sealed class ActivityStore
{
    private readonly string _filePath;
    private readonly object _lock = new();
    private ActivityDatabase _db;

    private static readonly JsonSerializerOptions JsonOpts = new() { WriteIndented = true };

    public ActivityStore(string filePath)
    {
        _filePath = filePath;
        _db = LoadFromDisk();
    }

    private ActivityDatabase LoadFromDisk()
    {
        try
        {
            if (File.Exists(_filePath))
            {
                var json = File.ReadAllText(_filePath);
                var parsed = JsonSerializer.Deserialize<ActivityDatabase>(json);
                if (parsed?.Days != null)
                {
                    foreach (var kv in parsed.Days)
                    {
                        if (kv.Value.HourlyActiveSeconds is not { Length: 24 })
                            kv.Value.HourlyActiveSeconds = new long[24];
                        if (kv.Value.HourlyCodingSeconds is not { Length: 24 })
                            kv.Value.HourlyCodingSeconds = new long[24];
                        kv.Value.AppSeconds ??= new Dictionary<string, long>(StringComparer.OrdinalIgnoreCase);
                    }
                    return parsed;
                }
            }
        }
        catch { }

        return new ActivityDatabase();
    }

    public DailyActivity GetOrCreateDay(DateTime localNow)
    {
        lock (_lock)
        {
            string key = localNow.ToString("yyyy-MM-dd");
            if (!_db.Days.TryGetValue(key, out var day))
            {
                day = new DailyActivity { Date = key };
                _db.Days[key] = day;
            }
            return day;
        }
    }

    public void RecordTick(DateTime localNow, int seconds, string? foregroundApp, bool isCodingApp, bool chromeRunning)
    {
        if (seconds <= 0) return;

        lock (_lock)
        {
            var day = GetOrCreateDay(localNow);
            int hour = Math.Clamp(localNow.Hour, 0, 23);

            day.TotalActiveSeconds += seconds;
            day.HourlyActiveSeconds[hour] += seconds;

            if (isCodingApp)
            {
                day.CodingSeconds += seconds;
                day.HourlyCodingSeconds[hour] += seconds;
            }

            if (chromeRunning)
            {
                day.BrowserSeconds += seconds;
            }

            if (!string.IsNullOrWhiteSpace(foregroundApp))
            {
                day.AppSeconds.TryGetValue(foregroundApp, out long prev);
                day.AppSeconds[foregroundApp] = prev + seconds;
            }
        }
    }

    public object GetSnapshot(DateTime localNow, string status, bool tracking, string? foregroundApp, bool isCodingApp, bool chromeRunning, int idleSeconds)
    {
        lock (_lock)
        {
            var today = GetOrCreateDay(localNow);
            var history = new List<object>();
            for (int i = 6; i >= 0; i--)
            {
                string key = localNow.Date.AddDays(-i).ToString("yyyy-MM-dd");
                if (_db.Days.TryGetValue(key, out var d))
                {
                    history.Add(new
                    {
                        date = d.Date,
                        totalActiveSeconds = d.TotalActiveSeconds,
                        codingSeconds = d.CodingSeconds,
                        browserSeconds = d.BrowserSeconds
                    });
                }
                else
                {
                    history.Add(new
                    {
                        date = key,
                        totalActiveSeconds = 0L,
                        codingSeconds = 0L,
                        browserSeconds = 0L
                    });
                }
            }

            return new
            {
                status,
                tracking,
                foregroundApp = foregroundApp ?? "",
                isCodingApp,
                chromeRunning,
                idleSeconds,
                today = new
                {
                    date = today.Date,
                    totalActiveSeconds = today.TotalActiveSeconds,
                    codingSeconds = today.CodingSeconds,
                    browserSeconds = today.BrowserSeconds,
                    hourlyActiveSeconds = (long[])today.HourlyActiveSeconds.Clone(),
                    hourlyCodingSeconds = (long[])today.HourlyCodingSeconds.Clone()
                },
                history
            };
        }
    }

    public void Save()
    {
        lock (_lock)
        {
            try
            {
                var dir = Path.GetDirectoryName(_filePath);
                if (!string.IsNullOrEmpty(dir))
                    Directory.CreateDirectory(dir);

                _db.LastSavedUtc = DateTimeOffset.UtcNow;
                string tmp = _filePath + ".tmp";
                File.WriteAllText(tmp, JsonSerializer.Serialize(_db, JsonOpts));
                File.Move(tmp, _filePath, overwrite: true);
            }
            catch { }
        }
    }
}
