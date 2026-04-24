import whisper
from moviepy import VideoFileClip
import numpy as np
import wave
import sys

sys.stdout.reconfigure(encoding='utf-8')

video_path = r"C:\Users\alerrandro\Videos\videos validados\video validado 1 latam.mp4"
audio_path = r"C:\Users\alerrandro\Videos\editor\audio.wav"

print("Extraindo áudio...")
video = VideoFileClip(video_path)
video.audio.write_audiofile(audio_path)
video.close()

print("Processando áudio...")
with wave.open(audio_path, 'rb') as wf:
    sample_rate = wf.getframerate()
    frames = wf.readframes(-1)
    if wf.getsampwidth() == 2:
        audio_data = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
    else:
        audio_data = np.frombuffer(frames, dtype=np.float32)

if sample_rate != 16000:
    import scipy.signal as signal
    audio_data = signal.resample(audio_data, int(len(audio_data) * 16000 / sample_rate))

print("Carregando modelo Whisper (medium - melhor para pt)...")
model = whisper.load_model("medium")

print("Transcrevendo em português...")
import torch
torch.set_num_threads(1)

result = model.transcribe(audio_data, language="pt", initial_prompt="Este áudio é sobre saúde, alimentação, empanadas, exercício físico e bem-estar.")

with open(r"C:\Users\alerrandro\Videos\editor\transcricao.txt", "w", encoding="utf-8") as f:
    f.write(result["text"])

with open(r"C:\Users\alerrandro\Videos\editor\transcricao.txt", "r", encoding="utf-8") as f:
    print("\n=== TRANSCRIÇÃO COMPLETA ===")
    print(f.read())

print("\n=== SEGMENTOS ===")
for seg in result["segments"]:
    print(f"[{seg['start']:.2f}s - {seg['end']:.2f}s] {seg['text']}")

print("\nTranscrição salva em transcricao.txt")