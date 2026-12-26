"""Rebuild Vidyora Hindi teacher MP3s from the included scripts, without a network call."""
import argparse
import json
import re
import subprocess
from pathlib import Path

import imageio_ffmpeg
import kokoro_onnx
import numpy as np
import onnxruntime as ort


def render(model, text, clip, output):
    parts = []
    for phrase in re.findall(r'[^?।!]+[?।!]?', text):
        speech, rate = model.create(phrase.strip().replace('।', '.'), voice='hm_omega',
                                    speed=1.045, lang='hi')
        pause = 0.33 if phrase.endswith('?') else 0.135
        parts.extend([speech, np.zeros(int(rate * pause), dtype='float32')])
    samples = np.concatenate(parts).astype('float32')
    seconds = samples.size / rate
    if seconds < 1 or not np.isfinite(samples).all() or np.max(abs(samples)) < 0.02:
        raise ValueError(f'Invalid speech output for {clip}')
    # A board cue lasts 18 seconds. Reserve a margin before the next cue.
    filters = 'highpass=f=68,loudnorm=I=-17:TP=-2:LRA=8'
    if clip.startswith('b'):
        filters = f'atempo={max(1, seconds / 17.7)},' + filters
    dest = output / (clip + '.mp3')
    subprocess.run([
        imageio_ffmpeg.get_ffmpeg_exe(), '-hide_banner', '-loglevel', 'error', '-n',
        '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-af', filters,
        '-ar', '24000', '-b:a', '80k', str(dest)
    ], input=samples.tobytes(), check=True)
    print(dest, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('model', type=Path)
    parser.add_argument('voices', type=Path)
    parser.add_argument('output', type=Path, help='Use a new folder to preview the recordings.')
    parser.add_argument('clips', nargs='*', help='Optional clip IDs, e.g. c4 b6')
    args = parser.parse_args()
    lines = json.loads(Path(__file__).with_name('teacher.json').read_text(encoding='utf8'))
    selected = args.clips or list(lines)
    for clip in selected:
        if clip not in lines or not re.fullmatch('[cbk][0-9]+', clip):
            parser.error(f'Unknown clip {clip}')
    args.output.mkdir(parents=True, exist_ok=True)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 2
    session = ort.InferenceSession(str(args.model), options, providers=['CPUExecutionProvider'])
    model = kokoro_onnx.Kokoro.from_session(session, str(args.voices))
    for clip in selected:
        if not (args.output / (clip + '.mp3')).exists():
            render(model, lines[clip], clip, args.output)


if __name__ == '__main__':
    main()
