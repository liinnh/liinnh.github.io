#!/bin/bash
# setup.sh WORK_DIR   make the Python environment for hear.py and keys.py in WORK_DIR/venv
set -e
mkdir -p "$1" && cd "$1"
python3 -m venv venv && . venv/bin/activate
pip install -q numpy scipy soundfile librosa resampy mir_eval pretty_midi opencv-python-headless onnxruntime faster-whisper
pip install -q --no-deps basic-pitch # its own dependencies pull in TensorFlow, which isn't needed
python -c "import cv2, librosa, faster_whisper; from basic_pitch.inference import predict" 2>/dev/null && echo "ready: . $PWD/venv/bin/activate"
