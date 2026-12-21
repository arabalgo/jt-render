#!/bin/bash
# Kaggle one-shot: needs Internet ON + GPU. Then in Python: exec(open('/kaggle/working/jt-render/tools/colab_go.py').read()); go('018-loss999-sample', ar=True, base='/kaggle/working', gpu='--no-sandbox --use-gl=angle --use-angle=gl-egl')
cd /kaggle/working && rm -rf jt-render && git clone -q --depth 1 https://github.com/arabalgo/jt-render.git
apt-get -qq update >/dev/null
apt-get -qq install -y ffmpeg libvulkan1 libegl1 libgl1 >/dev/null 2>&1
if ! which google-chrome >/dev/null; then
  wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  apt-get -qq install -y ./google-chrome-stable_current_amd64.deb >/dev/null
fi
google-chrome --version; nvidia-smi -L; ls /usr/lib/x86_64-linux-gnu | grep -i "egl_nvidia\|nvidia" | head -5
