# Uso: python3 insert.py spec.py '[["uAnchor","uNew"],...]'  — insere as unidades do spec depois das âncoras.
import sys, json, re, runpy
sys.path.insert(0, __import__('os').path.dirname(__file__))
from helpers import fmt, check
spec = runpy.run_path(sys.argv[1], init_globals={k: v for k, v in __import__('helpers').__dict__.items() if not k.startswith('_')})
units = {v['id']: v for k, v in spec.items() if isinstance(v, dict) and v.get('section') == 'basics'}
pairs = json.loads(sys.argv[2])
p = '/home/user/pausa/src/data/basicUnits.ts'; s = open(p, encoding='utf-8').read()
errs = []
for u in units.values(): errs += check(u)
if errs: print('\n'.join(errs)); sys.exit(1)
for anchor, new in pairs:
    u = units[new]
    assert f'    id: "{new}",\n    level' not in s, 'já existe ' + new
    start = s.index(f'  {{\n    id: "{anchor}",\n    level')
    nxt = s.find('\n  {\n    id: "', start + 10)
    pos = nxt + 1 if nxt != -1 else s.rindex('];')
    s = s[:pos] + '  ' + fmt(u, 1) + ',\n' + s[pos:]
open(p, 'w', encoding='utf-8').write(s)
print('ok', len(pairs))
