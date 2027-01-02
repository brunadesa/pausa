# Acrescenta as gravações novas em pacotes novos (os antigos não mudam) e atualiza index.json e AUDIO_VERSION.
import sys, json, os, hashlib
texts_file, clips, audio_dir, ver_file = sys.argv[1:5]
idx_path = f'{audio_dir}/index.json'
idx = json.load(open(idx_path))
missing = [t for t in json.load(open(texts_file)) if t not in idx]
n = max(v[0] for v in idx.values()) + 1
cur = bytearray(); LIMIT = 620_000
def flush():
    global cur, n
    if cur: open(f'{audio_dir}/p{n}.mp3', 'wb').write(cur); n += 1; cur = bytearray()
for t in missing:
    b = open(f"{clips}/{hashlib.sha1(t.encode()).hexdigest()[:16]}.mp3", 'rb').read()
    if len(cur) + len(b) > LIMIT: flush()
    idx[t] = [n, len(cur), len(b)]; cur += b
flush()
raw = json.dumps(idx, ensure_ascii=False, separators=(',', ':'))
open(idx_path, 'w').write(raw)
ver = hashlib.sha1(raw.encode()).hexdigest()[:10]
open(ver_file, 'w').write("// Gerado pelo empacotador de áudio: muda quando as gravações mudam (evita cache velho).\nexport const AUDIO_VERSION = '%s';\n" % ver)
print('novos', len(missing), 'pacotes até p%d' % (n - 1), 'versão', ver)
