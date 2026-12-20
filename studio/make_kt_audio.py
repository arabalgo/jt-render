# King Taster (003), full video: builds voice_kt.mp3 (long pauses shortened), captions_kt.ass
# (one white word at a time) and timeline_kt.json (one shot per beat) from the episode's word timings.
import json, subprocess, sys, os
FF = sys.argv[1] if len(sys.argv) > 1 else 'ffmpeg'
HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.join(HERE, '..', 'episodes', '003-king-taster')
ep = open(os.path.join(EP, 'episode.js'), encoding='utf-8').read()
W = json.loads(ep[ep.index('{'):ep.rindex('}') + 1])['words']
TAIL = 2.0                     # Tank's last image after the last word
PUNCH = 67                     # "and ate the last pizza": one silent beat before it
# (shot, first word index, camera kind)
SHOTS = [('kt_hook', 0, 'wide'), ('kt_john', 7, 'close'), ('kt_point', 12, 'wide'), ('kt_taste', 17, 'close'),
         ('kt_soup', 20, 'wide'), ('kt_soupT', 24, 'close'), ('kt_cake', 27, 'close'), ('kt_melon', 30, 'wide'),
         ('kt_window', 34, 'wide'), ('kt_belly', 40, 'close'), ('kt_rounder', 44, 'close'), ('kt_sank', 46, 'wide'),
         ('kt_pleased', 52, 'close'), ('kt_crown', 57, 'wide'), ('kt_eat', PUNCH, 'close')]

def kept_pause(i):             # the pause kept after word i (only long pauses are shortened)
    raw = W[i + 1]['s'] - W[i]['e']
    if raw < 0.3: return raw
    if i + 1 == PUNCH: return 0.6
    return 0.2 if W[i]['e'] < 8 else 0.4

segs, new, t0, a = [], {}, 0.0, max(0.0, W[0]['s'] - 0.04)
for i, w in enumerate(W):
    new[i] = (t0 + w['s'] - a, t0 + w['e'] - a)
    last = i + 1 == len(W)
    if last or W[i + 1]['s'] - w['e'] >= 0.3:
        b = w['e'] + (0.05 if last else kept_pause(i))
        segs.append((a, b)); t0 += b - a
        if not last: a = W[i + 1]['s']
total = round(t0 + TAIL, 2)
flt = ''.join('[0:a]atrim=%.3f:%.3f,asetpts=PTS-STARTPTS[a%d];' % (s, e, k) for k, (s, e) in enumerate(segs))
flt += ''.join('[a%d]' % k for k in range(len(segs))) + 'concat=n=%d:v=0:a=1,apad=whole_dur=%.3f[o]' % (len(segs), total)
subprocess.run([FF, '-y', '-v', 'error', '-i', os.path.join(EP, 'voice.mp3'), '-filter_complex', flt, '-map', '[o]',
                '-c:a', 'libmp3lame', '-q:a', '2', os.path.join(HERE, 'voice_kt.mp3')], check=True)

def ts(x): return '%d:%02d:%05.2f' % (int(x // 3600), int(x % 3600 // 60), x % 60)
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: W,DejaVu Sans,118,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,9,3,5,40,40,0,1',
       '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
for i, w in enumerate(W):
    s, e = new[i]; nxt = new[i + 1][0] if i + 1 < len(W) else None
    end = nxt if nxt is not None and nxt - e < 0.45 else e + 0.25
    txt = w['w'].replace('â€¦', '').replace('…', '')
    ass.append('Dialogue: 0,%s,%s,W,,0,0,0,,{\\pos(540,1300)\\fscx80\\fscy80\\t(0,80,\\fscx100\\fscy100)}%s' % (ts(s), ts(end), txt))
open(os.path.join(HERE, 'captions_kt.ass'), 'w', encoding='utf-8').write('\n'.join(ass) + '\n')

lines = []
for k, (shot, wi, kind) in enumerate(SHOTS):
    st = 0.0 if k == 0 else round(new[wi][0] - 0.05, 3)
    en = total if k + 1 == len(SHOTS) else round(new[SHOTS[k + 1][1]][0] - 0.05, 3)
    lines.append({'i': k + 1, 'shot': shot, 'fx': None, 'start': st, 'end': en, 'parts': [{'kind': kind, 'start': st, 'end': en}]})
json.dump({'duration': total, 'lines': lines}, open(os.path.join(HERE, 'timeline_kt.json'), 'w'), indent=1)
for l in lines: print('%-11s %5.2f-%5.2f  %.2f s' % (l['shot'], l['start'], l['end'], l['end'] - l['start']))
print('total', total, 's')
