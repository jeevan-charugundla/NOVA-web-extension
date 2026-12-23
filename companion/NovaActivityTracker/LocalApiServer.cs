using System.Net;
using System.Text;
using System.Text.Json;

namespace NovaActivityTracker;

public sealed class LocalApiServer : IDisposable
{
    private readonly HttpListener _listener = new();
    private readonly ActivityTrackerService _tracker;
    private readonly CancellationTokenSource _cts = new();
    private Task? _loopTask;

    public LocalApiServer(int port, ActivityTrackerService tracker)
    {
        _tracker = tracker;
        _listener.Prefixes.Add($"http://127.0.0.1:{port}/");
    }

    public void Start()
    {
        _listener.Start();
        _loopTask = Task.Run(() => ListenLoop(_cts.Token));
    }

    private async Task ListenLoop(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested && _listener.IsListening)
        {
            try
            {
                var ctx = await _listener.GetContextAsync().ConfigureAwait(false);
                _ = Task.Run(() => HandleRequest(ctx), ct);
            }
            catch (HttpListenerException) when (ct.IsCancellationRequested)
            {
                break;
            }
            catch (ObjectDisposedException)
            {
                break;
            }
            catch { }
        }
    }

    private void HandleRequest(HttpListenerContext ctx)
    {
        var req = ctx.Request;
        var res = ctx.Response;

        try
        {
            res.Headers["Access-Control-Allow-Origin"] = "*";
            res.Headers["Access-Control-Allow-Methods"] = "GET, OPTIONS";
            res.Headers["Access-Control-Allow-Headers"] = "Content-Type";
            res.Headers["Cache-Control"] = "no-store";

            if (req.HttpMethod.Equals("OPTIONS", StringComparison.OrdinalIgnoreCase))
            {
                res.StatusCode = 204;
                res.Close();
                return;
            }

            string path = req.Url?.AbsolutePath?.TrimEnd('/') ?? "";
            object payload;
            int statusCode = 200;

            if (path.Equals("/health", StringComparison.OrdinalIgnoreCase) ||
                path.Equals("/api/health", StringComparison.OrdinalIgnoreCase))
            {
                payload = new { ok = true, status = "online", version = "1.0.0" };
            }
            else if (path.Equals("/api/activity", StringComparison.OrdinalIgnoreCase))
            {
                payload = _tracker.GetApiSnapshot();
            }
            else
            {
                statusCode = 404;
                payload = new { error = "Not found" };
            }

            byte[] bytes = Encoding.UTF8.GetBytes(JsonSerializer.Serialize(payload));
            res.StatusCode = statusCode;
            res.ContentType = "application/json; charset=utf-8";
            res.ContentLength64 = bytes.Length;
            res.OutputStream.Write(bytes, 0, bytes.Length);
        }
        catch { }
        finally
        {
            try { res.Close(); } catch { }
        }
    }

    public void Dispose()
    {
        _cts.Cancel();
        try { _listener.Stop(); } catch { }
        try { _listener.Close(); } catch { }
        _cts.Dispose();
    }
}
