# Colab helper: exec(open('/content/jt-render/tools/colab_go.py').read()); go('008-goldfish')
# Renders one episode on the T4 GPU (EGL), adds the voice (loudnorm -16), writes /content/<ep>.mp4 and shows a frame sheet.
import subprocess as sp, os, glob, json, time
from IPython.display import Image, display

GPU = '--no-sandbox --use-gl=angle --use-angle=gl-egl'   # Vulkan gave a black picture; EGL works


def go(ep, sheet=True, ar=False, base='/content', gpu=GPU):
    t0 = time.time()
    R = base + '/jt-render'
    E = R + '/episodes/' + ep
    sp.run('cd %s && git pull -q' % R, shell=True)
    for x in glob.glob(E + '/*.mp4'):
        os.remove(x)
    sp.run(['python3', 'tools/render.py', '.', 'episodes/' + ep, '--mp4', '--timeout', '3000'], cwd=R,
           env=dict(os.environ, JT_NOAUDIO='1', CHROME_PATH='/usr/bin/google-chrome', JT_GPU_FLAGS=gpu, **({'JT_AR': '1'} if ar else {})), check=True)
    v = glob.glob(E + '/*.mp4')[0]
    t = open(E + '/episode.js', encoding='utf-8').read()
    off = json.loads(t[t.index('{'):t.rindex('}') + 1]).get('audioOffset') or 0
    out = base + '/%s.mp4' % ep
    sp.run('ffmpeg -y -v error -i "%s" -itsoffset %s -i %s/voice.mp3 -map 0:v -map 1:a -c:v libx264 -crf 23 -preset fast '
           '-c:a aac -b:a 160k -af loudnorm=I=-16:TP=-1.5:LRA=11 -shortest %s' % (v, off, E, out), shell=True, check=True)
    print('DONE %s in %.0f s, %d KB' % (ep, time.time() - t0, os.path.getsize(out) // 1024))
    if sheet:
        sp.run('ffmpeg -y -v error -i %s -vf fps=1/2,scale=300:-1,tile=6x2 -frames:v 1 ' + base + '/sheet.png' % out, shell=True)
        display(Image('' + base + '/sheet.png', width=1000))
