# Colab: exec(open('/content/jt-render/tools/colab_studio.py').read()); studio('episode_sm1.html', 'sm1', 0, 6)
# Renders an original-studio scene page (studio/) on the T4 GPU with EGL, then shows a frame sheet.
import subprocess as sp, os, time
from IPython.display import Image, display

S = '/content/jt-render/studio'
GPU = '--no-sandbox --use-gl=angle --use-angle=gl-egl'


def studio(page, name, start=None, end=None, fps=30):
    t0 = time.time()
    sp.run('cd /content/jt-render && git pull -q', shell=True)
    if not os.path.isdir(S + '/node_modules/three'):
        sp.run('cd %s && npm install --silent --no-audit --no-fund' % S, shell=True, check=True)
    out = '/content/%s.mp4' % name
    cmd = ['node', 'render.js', page, out, str(fps)] + ([str(start), str(end)] if start is not None else [])
    r = sp.run(cmd, cwd=S, env=dict(os.environ, JT_GPU_FLAGS=GPU, CHROME_PATH='/usr/bin/google-chrome'), capture_output=True, text=True)
    print((r.stdout + r.stderr)[-1500:])
    print('DONE %s in %.0f s, %d KB' % (name, time.time() - t0, os.path.getsize(out) // 1024))
    sp.run('ffmpeg -y -v error -i %s -vf fps=1,scale=240:-1,tile=6x2 -frames:v 1 /content/sheet.png' % out, shell=True)
    display(Image('/content/sheet.png', width=1100))


def finish(name, voice, ass, drive='/content/drive/MyDrive/JT-videos'):
    """Adds the voice (loudnorm -16), burns one-word captions, saves to Google Drive."""
    src, out = '/content/%s.mp4' % name, '%s/%s.mp4' % (drive, name)
    os.makedirs(drive, exist_ok=True)
    sp.run('cd %s && ffmpeg -y -v error -i %s -i %s -map 0:v -map 1:a -vf "ass=%s" -c:v libx264 -crf 21 -preset fast '
           '-c:a aac -b:a 160k -af loudnorm=I=-16:TP=-1.5:LRA=11 -shortest "%s"' % (S, src, voice, ass, out), shell=True, check=True)
    print('SAVED', out, os.path.getsize(out) // 1024, 'KB')
    d = float(sp.run('ffprobe -v error -show_entries format=duration -of csv=p=0 "%s"' % out, shell=True, capture_output=True, text=True).stdout or 6)
    sp.run('ffmpeg -y -v error -i "%s" -vf fps=%.4f,scale=200:-1,tile=8x2 -frames:v 1 /content/sheet.png' % (out, 16 / d), shell=True)
    display(Image('/content/sheet.png', width=1100))
