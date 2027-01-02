import sys, json, wave, os, subprocess, hashlib
from piper import PiperVoice
from piper.config import SynthesisConfig
model, texts_file, outdir = sys.argv[1:4]
os.makedirs(outdir, exist_ok=True)
v = PiperVoice.load(model)
texts = json.load(open(texts_file))
for t in texts:
    h = hashlib.sha1(t.encode()).hexdigest()[:16]
    mp3 = f'{outdir}/{h}.mp3'
    if os.path.exists(mp3): continue
    w = f'{outdir}/{h}.wav'
    with wave.open(w, 'wb') as wf: v.synthesize_wav(t, wf)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ar','24000','-ac','1','-b:a','40k','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.08',mp3], check=True)
    os.remove(w)
print('done', len(texts))
