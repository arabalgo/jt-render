#!/usr/bin/env python3
"""Voice for 015-three-am: John (en-US-BrianNeural +40 %), one line per scene, short gaps, real word timings into episode.js."""
import asyncio, json, os, re, subprocess, sys
import certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
EP = os.path.join(HERE, "..", "episodes", "015-three-am")
GAP = 0.14      # seconds between lines (no gap over 0.2 s)
PUNCH_GAP = 0.5  # one silent beat before the punchline

ep_txt = open(os.path.join(EP, "episode.js"), encoding="utf-8").read()
ep = json.loads(ep_txt[ep_txt.index("{"):ep_txt.rindex("}") + 1])
lines = [sc["text"] for sc in ep["scenes"]]

async def one(i, text):
    c = edge_tts.Communicate(text, "en-US-BrianNeural", rate="+40%", boundary="WordBoundary")
    ev = []
    raw = os.path.join(EP, "_l%02d.mp3" % i)
    with open(raw, "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary": ev.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
    return raw, ev

async def main():
    res = []
    for i, t in enumerate(lines):
        res.append(await one(i, t))
    return res

res = asyncio.run(main())
words, parts, T = [], [], 0.0
for i, (raw, ev) in enumerate(res):
    toks = lines[i].split()
    assert len(toks) == len(ev), (i, toks, [e[0] for e in ev])
    a = max(0.0, ev[0][1] - 0.03); b = ev[-1][2] + 0.10
    out = os.path.join(EP, "_t%02d.mp3" % i)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-af", "atrim=%.3f:%.3f,asetpts=PTS-STARTPTS" % (a, b), "-ar", "24000", "-ac", "1", out], check=True)
    for tok, (w, s0, e0) in zip(toks, ev):
        words.append({"w": tok, "s": round(T + s0 - a, 3), "e": round(T + e0 - a, 3)})
    parts.append(out)
    T += (b - a) + (PUNCH_GAP if i == len(res) - 2 else GAP)
# concat with explicit silences
flt = "".join("[%d:a]apad=pad_dur=%.3f[p%d];" % (k, (PUNCH_GAP if k == len(parts) - 2 else GAP) if k < len(parts) - 1 else 0, k) for k in range(len(parts)))
flt += "".join("[p%d]" % k for k in range(len(parts))) + "concat=n=%d:v=0:a=1[o]" % len(parts)
cmd = ["ffmpeg", "-y", "-v", "error"]
for p in parts: cmd += ["-i", p]
cmd += ["-filter_complex", flt, "-map", "[o]", "-c:a", "libmp3lame", "-q:a", "2", os.path.join(EP, "voice.mp3")]
subprocess.run(cmd, check=True)
for p in parts: os.remove(p)
for raw, _ in res: os.remove(raw)
ep["words"] = words; ep["audio"] = "voice.mp3"; ep["audioOffset"] = 0
open(os.path.join(EP, "episode.js"), "w", encoding="utf-8").write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
print("lines", len(lines), "words", len(words), "voice end %.2f s" % words[-1]["e"])
for i, sc in enumerate(ep["scenes"][:5]): print(i, sc["text"], [ (w["w"], w["s"]) for w in words if True][:0])
