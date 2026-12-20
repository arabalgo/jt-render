# Builds voice_kt.mp3 (gaps trimmed) and captions_kt.ass (one word at a time, white with black outline) for the King Taster sample.
import json, subprocess, sys, os
FF = sys.argv[1] if len(sys.argv) > 1 else 'ffmpeg'
HERE = os.path.dirname(os.path.abspath(__file__))
ep = open(os.path.join(HERE, '..', 'episodes', '003-king-taster', 'episode.js'), encoding='utf-8').read()
words = json.loads(ep[ep.index('{'):ep.rindex('}') + 1])['words']
SEG = [(0.0, 1.55), (2.35, 3.6), (4.75, 7.6)]        # kept pieces of the original voice
out, t0 = [], 0.0
for a, b in SEG:
    for w in words:
        if a <= w['s'] < b:
            out.append((w['w'].replace('â€¦', '').replace('…', ''), w['s'] - a + t0, w['e'] - a + t0))
    t0 += b - a
src = os.path.join(HERE, '..', 'episodes', '003-king-taster', 'voice.mp3')
flt = ''.join('[0:a]atrim=%s:%s,asetpts=PTS-STARTPTS[a%d];' % (a, b, i) for i, (a, b) in enumerate(SEG))
flt += ''.join('[a%d]' % i for i in range(len(SEG))) + 'concat=n=%d:v=0:a=1[o]' % len(SEG)
subprocess.run([FF, '-y', '-v', 'error', '-i', src, '-filter_complex', flt, '-map', '[o]', '-c:a', 'libmp3lame', '-q:a', '2', os.path.join(HERE, 'voice_kt.mp3')], check=True)

def ts(x):
    h, m, s = int(x // 3600), int(x % 3600 // 60), x % 60
    return '%d:%02d:%05.2f' % (h, m, s)
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: W,DejaVu Sans,118,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,9,3,5,40,40,0,1',
       '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
for i, (w, s, e) in enumerate(out):
    end = out[i + 1][1] if i + 1 < len(out) and out[i + 1][1] - e < 0.35 else e + 0.25
    ass.append('Dialogue: 0,%s,%s,W,,0,0,0,,{\\pos(540,1300)\\fscx80\\fscy80\\t(0,80,\\fscx100\\fscy100)}%s' % (ts(s), ts(end), w))
open(os.path.join(HERE, 'captions_kt.ass'), 'w', encoding='utf-8').write('\n'.join(ass) + '\n')
print(len(out), 'words, voice', round(t0, 2), 's')
