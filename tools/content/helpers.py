# Recriação do gerador de unidades de Fundamentos (formato de src/data/basicUnits.ts).
import json, re
def _ex(d, alt):
    if alt is not None:
        a = dict(alt); a['id'] = a['id']; d['alt'] = a
    return d
def _eg(eg): return {'en': eg[0], 'pt': eg[1]}
def C(id, opts, explain, eg, prompt, alt=None):
    return _ex({'id': id, 'type': 'choice', 'instruction': 'O que significa esta frase?', 'prompt': prompt,
                'options': opts, 'answer': 0, 'explain': explain, 'example': _eg(eg)}, alt)
def F(id, sentence, tr, opts, explain, eg, alt=None):
    return _ex({'id': id, 'type': 'fill', 'instruction': 'Complete a frase.', 'sentence': sentence, 'translation': tr,
                'options': opts, 'answer': 0, 'explain': explain, 'example': _eg(eg)}, alt)
def B(id, pt, answer, distractors, end, explain, eg, accept=None):
    d = {'id': id, 'type': 'build', 'instruction': 'Monte a frase em inglês.', 'source': pt, 'tiles': answer.split(),
         'distractors': distractors, 'end': end}
    if accept: d['accept'] = accept
    d.update({'explain': explain, 'example': _eg(eg)})
    return d
def D(id, scene, lines, opts, explain, eg, alt=None):
    return _ex({'id': id, 'type': 'dialogue', 'instruction': 'Escolha a melhor resposta.', 'scene': scene,
                'lines': [{'who': w, 'text': t} for w, t in lines], 'options': opts, 'answer': 0,
                'explain': explain, 'example': _eg(eg)}, alt)
def L(id, audio, question, opts, explain, eg, alt=None):
    return _ex({'id': id, 'type': 'listen', 'instruction': 'Ouça e responda.', 'audio': audio, 'question': question,
                'options': opts, 'answer': 0, 'explain': explain, 'example': _eg(eg)}, alt)
def W(id, pt, model, accepts, explain, eg, alt=None):
    return _ex({'id': id, 'type': 'write', 'instruction': 'Escreva em inglês.', 'source': pt, 'model': model,
                'accept': accepts, 'explain': explain, 'example': _eg(eg)}, alt)
def lesson(id, title, goal, exs): return {'id': id, 'title': title, 'goal': goal, 'kind': 'core', 'exercises': exs}
def bunit(id, title, objective, art, lessons):
    return {'id': id, 'level': 'A1', 'track': 'core', 'title': title, 'objective': objective, 'englishLevel': 0,
            'art': art, 'lessons': lessons, 'section': 'basics'}

def fmt(v, ind):
    p = '  ' * ind
    if isinstance(v, dict):
        out = ['{']
        for k, x in v.items(): out.append(f"{p}  {k}: {fmt(x, ind + 1)},")
        out.append(p + '}'); return '\n'.join(out)
    if isinstance(v, list):
        if all(not isinstance(x, (dict, list)) for x in v): return '[' + ', '.join(json.dumps(x, ensure_ascii=False) for x in v) + ']'
        out = ['[']
        for x in v: out.append(f"{p}  {fmt(x, ind + 1)},")
        out.append(p + ']'); return '\n'.join(out)
    return json.dumps(v, ensure_ascii=False)

def check(u):
    errs = []
    ids = set()
    for l in u['lessons']:
        assert len(l['exercises']) == 6, l['id']
        for e0 in l['exercises']:
            for e in [e0, e0.get('alt')]:
                if not e: continue
                if e['id'] in ids: errs.append('id repetido ' + e['id'])
                ids.add(e['id'])
                if len(e['explain']) <= 10: errs.append(f"explain curto {e['id']}: {e['explain']}")
                if 'options' in e and len(set(e['options'])) != len(e['options']): errs.append('opção repetida ' + e['id'])
                if e['type'] == 'build':
                    for d in e['distractors']:
                        if ' ' in d: errs.append('distrator com espaço ' + e['id'])
                        if d in e['tiles']: errs.append('distrator igual a peça ' + e['id'])
                if e['type'] == 'fill' and '___' not in e['sentence']: errs.append('sem lacuna ' + e['id'])
                if e['type'] == 'write':
                    norm = lambda s: re.sub(r"[.!?,…]", '', s.lower()).replace('’', "'").strip()
                    if norm(e['model']) not in [norm(a) for a in e['accept']]: errs.append('modelo fora do accept ' + e['id'] + ' ' + e['model'])
    return errs
