#!/bin/bash
# Colab: let headless Chrome use the NVIDIA GPU, then probe which flags give WebGL on it.
# Writes the winning flags to /content/gpu_flags.txt (empty = none found).
pkill -f google-chrome >/dev/null 2>&1
echo "driver: $(nvidia-smi --query-gpu=driver_version --format=csv,noheader)"
ls /usr/lib64-nvidia 2>/dev/null | grep -iE 'libEGL_nvidia|libGLX_nvidia|vulkan' | head
apt-get -qq install -y libvulkan1 libegl1 libgl1 vulkan-tools >/dev/null 2>&1
mkdir -p /usr/share/glvnd/egl_vendor.d /etc/vulkan/icd.d
echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}' > /usr/share/glvnd/egl_vendor.d/10_nvidia.json
echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libGLX_nvidia.so.0","api_version":"1.3.0"}}' > /etc/vulkan/icd.d/nvidia_icd.json
echo /usr/lib64-nvidia > /etc/ld.so.conf.d/zz-nvidia.conf && ldconfig
vulkaninfo --summary 2>/dev/null | grep -iE 'deviceName|driverName' | head -4

cat > /content/probe.html <<'EOF'
<canvas id=c></canvas><script>
const g=document.getElementById('c').getContext('webgl2');let r='NO-WEBGL';
if(g){const e=g.getExtension('WEBGL_debug_renderer_info');r=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER);}
document.body.setAttribute('data-r',r);</script>
EOF
: > /content/gpu_flags.txt
for F in "--use-angle=vulkan --enable-features=Vulkan --disable-vulkan-surface" \
         "--use-angle=vulkan --enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan --disable-vulkan-surface" \
         "--use-gl=angle --use-angle=gl-egl" \
         "--use-gl=angle --use-angle=gl" \
         "--use-gl=egl"; do
  R=$(LD_LIBRARY_PATH=/usr/lib64-nvidia timeout 60 google-chrome --headless=new --no-sandbox --ignore-gpu-blocklist --enable-gpu \
      $F --virtual-time-budget=3000 --dump-dom file:///content/probe.html 2>/dev/null | grep -o 'data-r="[^"]*"')
  echo "$F -> $R"
  if [ ! -s /content/gpu_flags.txt ] && echo "$R" | grep -qi nvidia; then echo "$F" > /content/gpu_flags.txt; fi
done
echo "USING: $(cat /content/gpu_flags.txt)"
