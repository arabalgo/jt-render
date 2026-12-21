#!/usr/bin/env python3
"""Generic John voice (en-US-BrianNeural +40%) for an episode slug. usage: ep_voice.py <slug> [idx=gap ...] (gap seconds after line idx, 0-based)"""
import asyncio, json, os, subprocess, sys
import certifi
certifi.where = lambda: "/root/.ccr/ca-bundle.crt"
import edge_tts
HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.join(HERE, "..", "episodes", sys.argv[1])
GAPS = {int(a.split("=")[0]): float(a.split("=")[1]) for a in sys.argv[2:]}
GAP, PUNCH = float(os.environ.get("JT_GAP", "0.14")), float(os.environ.get("JT_PUNCH", "0.5"))
ep_txt = open(os.path.join(EP, "episode.js"), encoding="utf-8").read()
ep = json.loads(ep_txt[ep_txt.index("{"):ep_txt.rindex("}") + 1])
lines = [sc["text"] for sc in ep["scenes"]]
async def one(i, text):
    c = edge_tts.Communicate(text, "en-US-BrianNeural", rate=os.environ.get("JT_RATE", "+40%"), boundary="WordBoundary")
    ev, raw = [], os.path.join(EP, "_l%02d.mp3" % i)
    with open(raw, "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary": ev.append((ch["text"], ch["offset"] / 1e7, (ch["offset"] + ch["duration"]) / 1e7))
    return raw, ev
async def main(): return [await one(i, t) for i, t in enumerate(lines)]
res = asyncio.run(main())
gap_after = lambda k: GAPS.get(k, PUNCH if k == len(res) - 2 else GAP)
words, parts, T = [], [], 0.0
for i, (raw, ev) in enumerate(res):
    toks = lines[i].split()
    assert len(toks) == len(ev), (i, toks, [e[0] for e in ev])
    a = max(0.0, ev[0][1] - 0.03); b = ev[-1][2] + 0.10
    out = os.path.join(EP, "_t%02d.mp3" % i)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-af", "atrim=%.3f:%.3f,asetpts=PTS-STARTPTS" % (a, b), "-ar", "24000", "-ac", "1", out], check=True)
    for tok, (w, s0, e0) in zip(toks, ev):
        words.append({"w": tok, "s": round(T + s0 - a, 3), "e": round(T + e0 - a, 3)})
    parts.append(out); T += (b - a) + gap_after(i)
flt = "".join("[%d:a]apad=pad_dur=%.3f[p%d];" % (k, gap_after(k) if k < len(parts) - 1 else 0, k) for k in range(len(parts)))
flt += "".join("[p%d]" % k for k in range(len(parts))) + "concat=n=%d:v=0:a=1[o]" % len(parts)
cmd = ["ffmpeg", "-y", "-v", "error"]
for p in parts: cmd += ["-i", p]
cmd += ["-filter_complex", flt, "-map", "[o]", "-c:a", "libmp3lame", "-q:a", "2", os.path.join(EP, "voice.mp3")]
subprocess.run(cmd, check=True)
for p in parts: os.remove(p)
for raw, _ in res: os.remove(raw)
ep["words"] = words; ep["audio"] = "voice.mp3"; ep["audioOffset"] = 0
open(os.path.join(EP, "episode.js"), "w", encoding="utf-8").write("window.EPISODE = " + json.dumps(ep, indent=1, ensure_ascii=False) + ";\n")
print(sys.argv[1], "lines", len(lines), "words", len(words), "voice end %.2f s" % words[-1]["e"])
