import json, re, unicodedata, hashlib, sys, collections
from wordfreq import zipf_frequency
sys.path.insert(0, sys.argv[0].rsplit('/',1)[0])
from dict_supp import SUPP, BLOCK, IRREG
P=sys.argv[1]; OUT=sys.argv[2]; VER=sys.argv[3]
d={**json.load(open(P+'/dict-1.json')),**json.load(open(P+'/dict-2.json'))}
cap=json.load(open(P+'/capital.json'))
POS={'verb':'verbo','noun':'substantivo','adjective':'adjetivo','adverb':'advérbio','pronoun':'pronome','preposition':'preposição','conjunction':'conjunção','phrase':'expressão','interjection':'interjeição','article':'artigo','determiner':'determinante','numeral':'numeral','number':'numeral','particle':'partícula','suffix':'sufixo','prefix':'prefixo','abbreviation':'abreviação','proper noun':'nome próprio','contraction':'contração','idiom':'expressão','proverb':'provérbio','prepositional phrase':'expressão','adj':'adjetivo'}
posl=[]; posi={}
def pidx(p):
    lab=POS.get(p,p)
    if lab not in posi: posi[lab]=len(posl); posl.append(lab)
    return posi[lab]
W={}; tier={}
def add(k,v):
    senses=[]
    for s in v[0][:5]:
        pos,mean=s[0],(s[1] or '').strip()
        if not mean: continue
        mean=re.sub(r'\s*:\s*$','',mean)
        if len(mean)>140: mean=mean[:137].rstrip()+'…'
        e=[pidx(pos),mean]
        if len(s)>3 and s[3]: e.append(s[3])
        senses.append(e)
    if senses: W[k]=senses; tier[k]=v[1] if len(v)>1 else 1
for k,v in d.items(): add(k,v)
nc=0
for k,v in cap.items():
    if k.lower() in W or len(v)<3 or v[2]!='word' or v[1] not in (0,1): continue
    if len(k)>1 and k.isupper(): continue
    add(k,v); nc+=1
# reverse index
fold=lambda s: unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()
BAD=re.compile(r'forma|plural|passado|particípio|pretérito|terceira|primeira|segunda pessoa|contração|contraído|grau|gerúndio|indicador|caso |usado|relativo|que |o mesmo|abrevia|variante|alternativ|singular',re.I)
rank={0:0,3:1,1:2}
cands=collections.defaultdict(list)
for k,senses in W.items():
    if len(k)>24 or not re.fullmatch(r"[a-z][a-z' -]*",k): continue
    t=rank.get(tier[k],3)
    for si,s in enumerate(senses):
        if len(s)>2: continue
        if BAD.search(s[1]): continue
        m=re.sub(r'\([^)]*\)','',s[1])
        for pi,part in enumerate(re.split(r'[,;/]',m)):
            p=part.strip(' .!?"“”\'').lower()
            if not p or len(p)>28 or len(p.split())>3: continue
            p=re.sub(r'^(o|a|os|as|um|uma) ','',p) if posl[s[0]]=='substantivo' else p
            cands[fold(p)].append((-(zipf_frequency(k,'en')+(1.5 if si==0 and pi==0 else 0.7 if si==0 else 0)-0.3*t-1.2*k.count(' ')), k))
infl={k for k,ss in W.items() if any(len(x)>2 for x in ss)}
R={}
for p,lst in cands.items():
    multi=' ' in p
    def ok(k):
        if k in BLOCK or k in IRREG or k in infl: return False
        if k.count(' ')>=(3 if multi else 2): return False
        isverb=k in W and posl[W[k][0][0]]=='verbo'
        for suf,adds in (('ing',('','e')),('ed',('','e')),('s',('',))):
            if k.endswith(suf) and len(k)>len(suf)+2 and any((k[:-len(suf)]+a) in W for a in adds) and suf!='s' and isverb: return False
        if isverb and k.endswith('ied') and (k[:-3]+'y') in W: return False
        return True
    lst=[x for x in lst if ok(x[1])] or [x for x in lst if x[1] not in BLOCK]
    lst.sort(); seen=[]
    for *_,k in lst:
        if k not in seen: seen.append(k)
        if len(seen)>=5: break
    R[p]=seen
for p,ens in SUPP.items():
    R[p]=ens+[e for e in R.get(p,[]) if e not in ens][:max(0,5-len(ens))]
data={'pos':posl,'w':W,'r':R}
s=json.dumps(data,ensure_ascii=False,separators=(',',':'))
open(OUT,'w').write(s)
h=hashlib.sha256(s.encode()).hexdigest()[:10]
open(VER,'w').write(f"// Gerado por build_dict.py. Não edite à mão.\nexport const DICT_VERSION = '{h}';\nexport const DICT_ENTRIES = {len(W)};\n")
print('entries',len(W),'capital',nc,'reverse',len(R),'MB',round(len(s.encode())/1e6,2))
for q in ['cansado','animado','entediado','comer','beber','ganhar','gato','pao','queijo','trabalhar','voce','obrigada','medico','roupa','escolher','estudar']: print(q,R.get(q))
