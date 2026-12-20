#!/bin/bash
# Colab one-shot setup: repo, ffmpeg, Chrome, NVIDIA EGL (the flags colab_go.py uses). Then in Python: exec(open('/content/jt-render/tools/colab_go.py').read()); go('<episode>')
cd /content && rm -rf jt-render && git clone -q --depth 1 https://github.com/arabalgo/jt-render.git
apt-get -qq update >/dev/null
apt-get -qq install -y ffmpeg libvulkan1 libegl1 libgl1 >/dev/null 2>&1
if ! which google-chrome >/dev/null; then
  wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  apt-get -qq install -y ./google-chrome-stable_current_amd64.deb >/dev/null
fi
mkdir -p /usr/share/glvnd/egl_vendor.d
echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}' > /usr/share/glvnd/egl_vendor.d/10_nvidia.json
echo /usr/lib64-nvidia > /etc/ld.so.conf.d/zz-nvidia.conf && ldconfig
google-chrome --version; nvidia-smi -L
