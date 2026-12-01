param(
    [int]$Port = 8765,
    [string]$Root = $PSScriptRoot
)

$source = @"
using System;
using System.IO;
using System.Net;
using System.Threading;

public static class StaticFileServer
{
    public static void Run(string rootDir, int port)
    {
        string fullRoot = Path.GetFullPath(rootDir);
        if (!fullRoot.EndsWith(Path.DirectorySeparatorChar.ToString()))
        {
            fullRoot += Path.DirectorySeparatorChar;
        }

        HttpListener listener = new HttpListener();
        listener.Prefixes.Add("http://localhost:" + port + "/");
        listener.Start();
        Console.WriteLine("LISTENING http://localhost:" + port + "/");

        while (listener.IsListening)
        {
            HttpListenerContext ctx;
            try
            {
                ctx = listener.GetContext();
            }
            catch (HttpListenerException)
            {
                break;
            }
            catch (ObjectDisposedException)
            {
                break;
            }

            ThreadPool.QueueUserWorkItem(_ => HandleRequest(ctx, fullRoot));
        }
    }

    private static void HandleRequest(HttpListenerContext ctx, string fullRoot)
    {
        try
        {
            string rawPath = ctx.Request.Url.AbsolutePath;
            if (string.IsNullOrEmpty(rawPath) || rawPath == "/")
            {
                rawPath = "/index.html";
            }

            string relative = Uri.UnescapeDataString(rawPath.TrimStart('/')).Replace('/', Path.DirectorySeparatorChar);
            string targetPath = Path.GetFullPath(Path.Combine(fullRoot, relative));

            if (!targetPath.StartsWith(fullRoot, StringComparison.OrdinalIgnoreCase) || !File.Exists(targetPath))
            {
                ctx.Response.StatusCode = 404;
                ctx.Response.Close();
                return;
            }

            string ext = Path.GetExtension(targetPath).ToLowerInvariant();
            string contentType = "application/octet-stream";
            if (ext == ".html" || ext == ".htm") contentType = "text/html; charset=utf-8";
            else if (ext == ".jpg" || ext == ".jpeg") contentType = "image/jpeg";
            else if (ext == ".png") contentType = "image/png";
            else if (ext == ".svg") contentType = "image/svg+xml";
            else if (ext == ".css") contentType = "text/css; charset=utf-8";
            else if (ext == ".js") contentType = "application/javascript; charset=utf-8";
            else if (ext == ".txt") contentType = "text/plain; charset=utf-8";
            else if (ext == ".xml") contentType = "application/xml; charset=utf-8";

            byte[] data = File.ReadAllBytes(targetPath);
            ctx.Response.StatusCode = 200;
            ctx.Response.ContentType = contentType;
            ctx.Response.ContentLength64 = data.Length;

            if (ext == ".jpg" || ext == ".jpeg")
            {
                ctx.Response.AddHeader("Cache-Control", "public, max-age=31536000, immutable");
            }
            else
            {
                ctx.Response.AddHeader("Cache-Control", "no-cache");
            }

            ctx.Response.OutputStream.Write(data, 0, data.Length);
            ctx.Response.OutputStream.Close();
        }
        catch
        {
            try { ctx.Response.Abort(); } catch { }
        }
    }
}
"@

Add-Type -TypeDefinition $source -Language CSharp
[StaticFileServer]::Run($Root, $Port)
