#!/usr/bin/env python3
"""Render an episode without clicking anything, using Google Chrome in headless mode.

  Preview (contact sheet of every scene, to check framing):
    python3 render.py <channel-folder> episodes/<slug> --preview
    python3 render.py <channel-folder> episodes/<slug> --preview 3.5,10,22.8      # specific times

  Finished video (MP4, 1080x1920, voice included):
    python3 render.py <channel-folder> episodes/<slug> --mp4

  Or just open it in your normal browser to watch and click "Export video":
    python3 render.py <channel-folder> episodes/<slug> --open

Results are written into the episode folder: preview.png, <title>.mp4.
Needs Google Chrome, Chromium or Microsoft Edge, and an internet connection (the engine loads Three.js and fonts from a CDN).
"""
import argparse, http.server, os, platform, shutil, socket, subprocess, sys, tempfile, threading, time, urllib.parse, webbrowser

CANDIDATES = {
    "Darwin": ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium",
               "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"],
    "Windows": [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
                r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"],
    "Linux": ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"],
}


def find_browser():
    env = os.environ.get("CHROME_PATH")
    if env and os.path.exists(env):
        return env
    for c in CANDIDATES.get(platform.system(), []) + CANDIDATES["Linux"]:
        p = c if os.path.isabs(c) else shutil.which(c)
        if p and os.path.exists(p):
            return p
    return None


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("channel", help="channel folder (holds index.html and character.js)")
    ap.add_argument("episode", help="episode folder, e.g. episodes/004-the-missing-hour")
    mode = ap.add_mutually_exclusive_group(required=True)
    mode.add_argument("--preview", nargs="?", const="scenes", help="contact sheet: 'scenes' (default) or comma-separated times in seconds")
    mode.add_argument("--mp4", action="store_true", help="render the finished MP4 with the voice")
    mode.add_argument("--open", action="store_true", help="serve the episode and open it in your browser")
    ap.add_argument("--timeout", type=int, default=1800, help="seconds to wait (default 1800)")
    a = ap.parse_args()

    channel = os.path.abspath(a.channel)
    ep_dir = os.path.join(channel, a.episode) if not os.path.isabs(a.episode) else a.episode
    ep_rel = os.path.relpath(os.path.join(ep_dir, "episode.js"), channel).replace(os.sep, "/")
    for need in ("index.html", "character.js"):
        if not os.path.exists(os.path.join(channel, need)):
            sys.exit(f"{need} not found in {channel} (run new_project.py first)")
    if not os.path.exists(os.path.join(channel, ep_rel)):
        sys.exit(f"episode.js not found at {os.path.join(channel, ep_rel)}")

    done, result = threading.Event(), {}

    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kw):
            super().__init__(*args, directory=channel, **kw)

        def log_message(self, *args):
            pass

        def do_GET(self):
            if self.path.startswith("/__progress"):
                p = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("p", ["0"])[0]
                print(f"\r  rendering… {float(p) * 100:5.1f}%", end="", flush=True)
                self.send_response(204); self.end_headers(); return
            super().do_GET()

        def do_POST(self):
            if not self.path.startswith("/__save/"):
                self.send_response(404); self.end_headers(); return
            name = os.path.basename(urllib.parse.unquote(self.path[len("/__save/"):])) or "output.bin"
            n = int(self.headers.get("Content-Length", 0))
            data = self.rfile.read(n)
            out = os.path.join(ep_dir, name)
            with open(out, "wb") as f:
                f.write(data)
            result["file"] = out
            self.send_response(200); self.end_headers(); self.wfile.write(b"ok")
            done.set()

    port = free_port()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{port}/index.html?ep={urllib.parse.quote(ep_rel)}"

    if a.open:
        print(f"Serving {channel}\nOpen: {base}\nPress Ctrl+C to stop.")
        webbrowser.open(base)
        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            return

    browser = find_browser()
    if not browser:
        sys.exit("Couldn't find Google Chrome, Chromium or Edge. Install Chrome, or set CHROME_PATH to its executable.\n"
                 f"You can still render by hand: python3 {sys.argv[0]} {a.channel} {a.episode} --open, then click Export video.")
    url = base + ("&autoexport=1" if a.mp4 else "&sheet=" + urllib.parse.quote(a.preview)) + "&rs=" + os.environ.get("JT_RS", "1") + ("&noaudio=1" if os.environ.get("JT_NOAUDIO") else "") + ("&ar=169" if os.environ.get("JT_AR") else "") + ("&t0=%s&t1=%s" % (os.environ["JT_T0"], os.environ["JT_T1"]) if os.environ.get("JT_T0") else "")
    profile = tempfile.mkdtemp(prefix="bsr-chrome-")
    cmd = [browser, "--headless=new", f"--user-data-dir={profile}", "--no-first-run", "--no-default-browser-check",
           "--autoplay-policy=no-user-gesture-required", "--ignore-gpu-blocklist", "--enable-gpu-rasterization",
           "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--window-size=1920,1080" if os.environ.get("JT_AR") else "--window-size=1080,1920",
           *os.environ.get("JT_GPU_FLAGS", "--use-angle=swiftshader --enable-unsafe-swiftshader").split(), url]
    # default = software GL (this PC's old GPU freezes the 3D in headless mode); Colab GPU sets JT_GPU_FLAGS
    print(("Rendering the MP4" if a.mp4 else "Rendering a preview sheet") + " with headless Chrome…")
    proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    t0 = time.time()
    try:
        if not done.wait(a.timeout):
            sys.exit("\nTimed out. Try --open and render in your browser instead.")
    finally:
        proc.terminate()
        try:
            proc.wait(10)
        except subprocess.TimeoutExpired:
            proc.kill()
        srv.shutdown()
        shutil.rmtree(profile, ignore_errors=True)
    f = result.get("file", "")
    if f.endswith("export-error.txt"):
        sys.exit("\nExport failed in the browser:\n" + open(f).read() + "\nTry --open and click Export video in Chrome.")
    print(f"\nSaved {f}  ({os.path.getsize(f) / 1e6:.1f} MB, {time.time() - t0:.0f}s)")


if __name__ == "__main__":
    main()
