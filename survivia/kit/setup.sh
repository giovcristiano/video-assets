#!/bin/bash
# Survivia GPU box setup: ComfyUI + MiniMax H3 (Comfy-Org/MiniMax-H3) + one ComfyUI per GPU.
set -e
cd /root
(command -v ffmpeg >/dev/null && ffmpeg -hide_banner -filters 2>/dev/null | grep -q ' ass ') || (apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ffmpeg rsync >/dev/null)
export HF_HUB_ENABLE_HF_TRANSFER=1
nvidia-smi --query-gpu=index,name,memory.total --format=csv
python3 -m venv /root/cvenv && . /root/cvenv/bin/activate
pip install -q --upgrade pip
pip install -q "huggingface_hub[hf_transfer]" requests pillow
[ -d ComfyUI ] || git clone -q https://github.com/comfyanonymous/ComfyUI.git
cd ComfyUI && git pull -q
pip install -q torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu130
pip install -q -r requirements.txt
M=/root/ComfyUI/models
dl(){ hf download Comfy-Org/MiniMax-H3 "$1" --local-dir /root/hfcache >/dev/null && mkdir -p "$M/$2" && ln -sf "/root/hfcache/$1" "$M/$2/"; echo "got $1"; }
dl diffusion_models/minimax_h3_fl2va_pruned_int8_convrot.safetensors diffusion_models &
dl text_encoders/qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors text_encoders &
dl loras/minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors loras &
dl vae/minimax_h3_video_vae_int8_convrot.safetensors vae &
dl vae/minimax_h3_audio_vae_fp32.safetensors vae &
wait
N=$(nvidia-smi -L | wc -l)
for i in $(seq 0 $((N-1))); do
  CUDA_VISIBLE_DEVICES=$i nohup python main.py --listen 127.0.0.1 --port $((18188+i)) --output-directory /root/surv/out_gpu$i > /root/comfy_$i.log 2>&1 &
done
echo "started $N ComfyUI instances"
