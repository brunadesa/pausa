/**
 * Tabelas de consulta (aba Revisar → Tabelas).
 * Cada linha é uma lista de células; `{ section }` abre um grupo dentro da tabela.
 */

export type TableRow = string[] | { section: string; note?: string };

export interface RefTable {
  id: string;
  group: 'Números' | 'Pronomes e verbo to be' | 'Adjetivos' | 'Verbos' | 'Para consultar';
  title: string;
  subtitle: string;
  cols: string[];
  /** Colunas em inglês: recebem lang="en" e entram no áudio da linha. */
  en: number[];
  /** Colunas escondidas no modo teste. */
  hide: number[];
  tips: string[];
  rows: TableRow[];
}

const S = (section: string, note?: string): TableRow => ({ section, note });

export const TABLES: RefTable[] = [
  {
    id: 'cardinals',
    group: 'Números',
    title: 'Números cardinais',
    subtitle: 'Contar: one, two, three…',
    cols: ['Número', 'Inglês'],
    en: [1],
    hide: [1],
    tips: [
      'Thirteen (13) e thirty (30) confundem. No -teen a força vai no fim: thir-TEEN. No -ty, vai no começo: THIR-ty.',
      'De 21 a 99, use hífen: twenty-one, forty-five, ninety-nine.',
      'Hundred, thousand e million não vão para o plural depois de um número: two hundred, five thousand.',
      'No inglês, a vírgula separa os milhares e o ponto separa os decimais: 1,500 é mil e quinhentos; 2.5 se lê two point five.',
      'Anos se leem em pares: 1990 = nineteen ninety; 2025 = twenty twenty-five.',
    ],
    rows: [
      S('De 0 a 12'),
      ['0', 'zero'], ['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five'], ['6', 'six'],
      ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten'], ['11', 'eleven'], ['12', 'twelve'],
      S('De 13 a 19', 'Todos terminam em -teen.'),
      ['13', 'thirteen'], ['14', 'fourteen'], ['15', 'fifteen'], ['16', 'sixteen'], ['17', 'seventeen'], ['18', 'eighteen'], ['19', 'nineteen'],
      S('Dezenas', 'Todas terminam em -ty.'),
      ['20', 'twenty'], ['21', 'twenty-one'], ['22', 'twenty-two'], ['30', 'thirty'], ['40', 'forty'], ['50', 'fifty'],
      ['60', 'sixty'], ['70', 'seventy'], ['80', 'eighty'], ['90', 'ninety'],
      S('Centenas e milhares'),
      ['100', 'one hundred'], ['101', 'one hundred and one'], ['250', 'two hundred and fifty'], ['1,000', 'one thousand'],
      ['1,500', 'one thousand five hundred'], ['10,000', 'ten thousand'], ['100,000', 'one hundred thousand'],
      ['1,000,000', 'one million'], ['1,000,000,000', 'one billion'],
    ],
  },
  {
    id: 'ordinals',
    group: 'Números',
    title: 'Números ordinais',
    subtitle: 'Ordem e datas: first, second, third…',
    cols: ['Nº', 'Inglês', 'Abreviação'],
    en: [1],
    hide: [1, 2],
    tips: [
      'Os diferentes: first, second, third, fifth, eighth, ninth e twelfth. Os demais é só somar -th: fourth, sixth, seventh.',
      'Abreviação: 1 termina em st, 2 em nd, 3 em rd e o resto em th. Exceção: 11th, 12th e 13th.',
      'Dezenas trocam -ty por -tieth: twenty → twentieth, thirty → thirtieth.',
      'Datas usam ordinal: May 10th se lê May tenth ou the tenth of May.',
      'Andares também: I live on the third floor.',
    ],
    rows: [
      S('De 1º a 10º'),
      ['1º', 'first', '1st'], ['2º', 'second', '2nd'], ['3º', 'third', '3rd'], ['4º', 'fourth', '4th'], ['5º', 'fifth', '5th'],
      ['6º', 'sixth', '6th'], ['7º', 'seventh', '7th'], ['8º', 'eighth', '8th'], ['9º', 'ninth', '9th'], ['10º', 'tenth', '10th'],
      S('De 11º a 20º'),
      ['11º', 'eleventh', '11th'], ['12º', 'twelfth', '12th'], ['13º', 'thirteenth', '13th'], ['14º', 'fourteenth', '14th'],
      ['15º', 'fifteenth', '15th'], ['16º', 'sixteenth', '16th'], ['17º', 'seventeenth', '17th'], ['18º', 'eighteenth', '18th'],
      ['19º', 'nineteenth', '19th'], ['20º', 'twentieth', '20th'],
      S('Datas e dezenas'),
      ['21º', 'twenty-first', '21st'], ['22º', 'twenty-second', '22nd'], ['23º', 'twenty-third', '23rd'], ['24º', 'twenty-fourth', '24th'],
      ['30º', 'thirtieth', '30th'], ['31º', 'thirty-first', '31st'], ['40º', 'fortieth', '40th'], ['50º', 'fiftieth', '50th'],
      ['100º', 'hundredth', '100th'],
    ],
  },
  {
    id: 'pronouns',
    group: 'Pronomes e verbo to be',
    title: 'Pronomes',
    subtitle: 'I, me, my, mine, myself',
    cols: ['Português', 'Sujeito', 'Objeto', 'Possessivo + coisa', 'Possessivo sozinho', 'Reflexivo'],
    en: [1, 2, 3, 4, 5],
    hide: [2, 3, 4, 5],
    tips: [
      'Sujeito faz a ação: I like coffee. She works here.',
      'Objeto vem depois do verbo ou da preposição: She called me. Come with us.',
      'Possessivo + coisa vem antes do substantivo: my car, their house.',
      'Possessivo sozinho substitui a coisa: The car is mine. Is this yours?',
      'Reflexivo é “eu mesma”: I did it myself. Help yourself!',
      'Cuidado: its (dele, de coisa) não tem apóstrofo. It’s é it is.',
    ],
    rows: [
      ['eu', 'I', 'me', 'my', 'mine', 'myself'],
      ['você', 'you', 'you', 'your', 'yours', 'yourself'],
      ['ele', 'he', 'him', 'his', 'his', 'himself'],
      ['ela', 'she', 'her', 'her', 'hers', 'herself'],
      ['ele, ela (coisa ou animal)', 'it', 'it', 'its', '—', 'itself'],
      ['nós', 'we', 'us', 'our', 'ours', 'ourselves'],
      ['vocês', 'you', 'you', 'your', 'yours', 'yourselves'],
      ['eles, elas', 'they', 'them', 'their', 'theirs', 'themselves'],
    ],
  },
  {
    id: 'tobe',
    group: 'Pronomes e verbo to be',
    title: 'Verbo to be',
    subtitle: 'Ser e estar: am, is, are, was, were',
    cols: ['Pessoa', 'Presente', 'Passado', 'Negativo', 'Pergunta'],
    en: [1, 2, 3, 4],
    hide: [1, 2, 3, 4],
    tips: [
      'To be é ser e estar ao mesmo tempo: I am tired (estou cansada); I am a lawyer (sou advogada).',
      'Na conversa, use a forma curta: I’m, you’re, she’s, we’re, they’re.',
      'Negativo: coloque not depois do verbo. Isn’t = is not, aren’t = are not, wasn’t = was not, weren’t = were not.',
      'Pergunta: o verbo vai para a frente. You are ready → Are you ready?',
      'Idade e fome usam to be: I’m 30. I’m hungry.',
    ],
    rows: [
      ['I', 'I am (I’m)', 'I was', 'I’m not / I wasn’t', 'Am I? / Was I?'],
      ['you', 'you are (you’re)', 'you were', 'you aren’t / you weren’t', 'Are you? / Were you?'],
      ['he', 'he is (he’s)', 'he was', 'he isn’t / he wasn’t', 'Is he? / Was he?'],
      ['she', 'she is (she’s)', 'she was', 'she isn’t / she wasn’t', 'Is she? / Was she?'],
      ['it', 'it is (it’s)', 'it was', 'it isn’t / it wasn’t', 'Is it? / Was it?'],
      ['we', 'we are (we’re)', 'we were', 'we aren’t / we weren’t', 'Are we? / Were we?'],
      ['they', 'they are (they’re)', 'they were', 'they aren’t / they weren’t', 'Are they? / Were they?'],
    ],
  },
  {
    id: 'opposites',
    group: 'Adjetivos',
    title: 'Adjetivos e opostos',
    subtitle: 'Big e small, cheap e expensive',
    cols: ['Inglês', 'Português', 'Oposto', 'Português'],
    en: [0, 2],
    hide: [2, 3],
    tips: [
      'O adjetivo vem antes do substantivo: a big house, an old friend.',
      'Adjetivo não tem plural: two big houses (nunca bigs).',
      'Com mais de um adjetivo, a ordem é opinião, tamanho, idade, cor e material: a nice small old red leather bag.',
      'Short serve de oposto para tall (pessoa) e para long (coisa). Old serve de oposto para young (pessoa) e para new (coisa).',
    ],
    rows: [
      S('Tamanho e forma'),
      ['big', 'grande', 'small', 'pequeno'], ['tall', 'alto (pessoa)', 'short', 'baixo'], ['long', 'comprido', 'short', 'curto'],
      ['high', 'alto (coisa)', 'low', 'baixo'], ['wide', 'largo', 'narrow', 'estreito'], ['thick', 'grosso', 'thin', 'fino'],
      ['heavy', 'pesado', 'light', 'leve'], ['full', 'cheio', 'empty', 'vazio'],
      S('Idade, tempo e lugar'),
      ['old', 'velho (pessoa)', 'young', 'jovem'], ['old', 'velho (coisa)', 'new', 'novo'], ['early', 'cedo', 'late', 'tarde'],
      ['fast', 'rápido', 'slow', 'devagar'], ['near', 'perto', 'far', 'longe'], ['open', 'aberto', 'closed', 'fechado'],
      S('Como as coisas são'),
      ['hot', 'quente', 'cold', 'frio'], ['wet', 'molhado', 'dry', 'seco'], ['clean', 'limpo', 'dirty', 'sujo'],
      ['hard', 'duro, difícil', 'soft', 'macio'], ['light', 'claro', 'dark', 'escuro'], ['quiet', 'silencioso', 'noisy', 'barulhento'],
      ['cheap', 'barato', 'expensive', 'caro'], ['easy', 'fácil', 'difficult', 'difícil'], ['safe', 'seguro', 'dangerous', 'perigoso'],
      ['right', 'certo', 'wrong', 'errado'], ['good', 'bom', 'bad', 'ruim'], ['beautiful', 'bonito', 'ugly', 'feio'],
      ['interesting', 'interessante', 'boring', 'chato'], ['busy', 'ocupado', 'free', 'livre'],
      S('Pessoas e sentimentos'),
      ['happy', 'feliz', 'sad', 'triste'], ['rich', 'rico', 'poor', 'pobre'], ['strong', 'forte', 'weak', 'fraco'],
      ['polite', 'educado', 'rude', 'grosseiro'], ['calm', 'calmo', 'nervous', 'nervoso'], ['hungry', 'com fome', 'full', 'satisfeito'],
    ],
  },
  {
    id: 'comparatives',
    group: 'Adjetivos',
    title: 'Comparativo e superlativo',
    subtitle: 'Taller, the tallest, more expensive',
    cols: ['Adjetivo', 'Comparativo', 'Superlativo', 'Português'],
    en: [0, 1, 2],
    hide: [1, 2],
    tips: [
      'Comparativo usa than: She is taller than me.',
      'Superlativo usa the: the tallest building in the city.',
      'Igualdade: as tall as (tão alto quanto). Negativa: not as expensive as.',
      'Palavras de duas sílabas que terminam em -y seguem a regra curta: easy → easier.',
    ],
    rows: [
      S('Curtos: + er / + est'),
      ['tall', 'taller', 'the tallest', 'alto'], ['cheap', 'cheaper', 'the cheapest', 'barato'], ['old', 'older', 'the oldest', 'velho'],
      ['fast', 'faster', 'the fastest', 'rápido'], ['small', 'smaller', 'the smallest', 'pequeno'], ['long', 'longer', 'the longest', 'comprido'],
      S('Terminam em -e: + r / + st'),
      ['nice', 'nicer', 'the nicest', 'legal'], ['large', 'larger', 'the largest', 'grande'], ['safe', 'safer', 'the safest', 'seguro'],
      ['late', 'later', 'the latest', 'tarde'],
      S('Dobram a última letra', 'Consoante + vogal + consoante.'),
      ['big', 'bigger', 'the biggest', 'grande'], ['hot', 'hotter', 'the hottest', 'quente'], ['thin', 'thinner', 'the thinnest', 'magro'],
      ['wet', 'wetter', 'the wettest', 'molhado'],
      S('Terminam em -y: troca por -ier / -iest'),
      ['easy', 'easier', 'the easiest', 'fácil'], ['happy', 'happier', 'the happiest', 'feliz'], ['busy', 'busier', 'the busiest', 'ocupado'],
      ['early', 'earlier', 'the earliest', 'cedo'], ['heavy', 'heavier', 'the heaviest', 'pesado'], ['funny', 'funnier', 'the funniest', 'engraçado'],
      S('Longos: more / most'),
      ['expensive', 'more expensive', 'the most expensive', 'caro'], ['beautiful', 'more beautiful', 'the most beautiful', 'bonito'],
      ['interesting', 'more interesting', 'the most interesting', 'interessante'], ['comfortable', 'more comfortable', 'the most comfortable', 'confortável'],
      ['important', 'more important', 'the most important', 'importante'], ['difficult', 'more difficult', 'the most difficult', 'difícil'],
      S('Irregulares', 'Estes precisam ser decorados.'),
      ['good', 'better', 'the best', 'bom'], ['bad', 'worse', 'the worst', 'ruim'], ['far', 'farther', 'the farthest', 'longe'],
      ['much / many', 'more', 'the most', 'muito, muitos'], ['little', 'less', 'the least', 'pouco'],
    ],
  },
  {
    id: 'regular',
    group: 'Verbos',
    title: 'Verbos regulares',
    subtitle: 'Passado com -ed: worked, lived, studied',
    cols: ['Inglês', 'Passado e particípio', 'Som do -ed', 'Português'],
    en: [0, 1],
    hide: [1, 2],
    tips: [
      'Nos regulares, passado e particípio são iguais: I worked / I have worked.',
      'O -ed tem três sons. /t/ depois de p, k, s, sh, ch e f: worked, stopped, watched.',
      '/ɪd/ só depois de t ou d: wanted, needed, decided. É a única vez em que o -ed vira uma sílaba a mais.',
      '/d/ em todos os outros: played, lived, called. Nunca diga “work-ED”.',
    ],
    rows: [
      S('+ ed'),
      ['work', 'worked', '/t/', 'trabalhar'], ['walk', 'walked', '/t/', 'caminhar'], ['talk', 'talked', '/t/', 'conversar'],
      ['ask', 'asked', '/t/', 'perguntar'], ['help', 'helped', '/t/', 'ajudar'], ['look', 'looked', '/t/', 'olhar'],
      ['cook', 'cooked', '/t/', 'cozinhar'], ['watch', 'watched', '/t/', 'assistir'], ['finish', 'finished', '/t/', 'terminar'],
      ['play', 'played', '/d/', 'jogar, brincar'], ['stay', 'stayed', '/d/', 'ficar'], ['enjoy', 'enjoyed', '/d/', 'aproveitar'],
      ['call', 'called', '/d/', 'ligar, chamar'], ['open', 'opened', '/d/', 'abrir'], ['clean', 'cleaned', '/d/', 'limpar'],
      ['listen', 'listened', '/d/', 'escutar'], ['learn', 'learned', '/d/', 'aprender'], ['answer', 'answered', '/d/', 'responder'],
      ['remember', 'remembered', '/d/', 'lembrar'], ['travel', 'traveled', '/d/', 'viajar'], ['rain', 'rained', '/d/', 'chover'],
      ['want', 'wanted', '/ɪd/', 'querer'], ['need', 'needed', '/ɪd/', 'precisar'], ['start', 'started', '/ɪd/', 'começar'],
      ['wait', 'waited', '/ɪd/', 'esperar'], ['visit', 'visited', '/ɪd/', 'visitar'], ['rent', 'rented', '/ɪd/', 'alugar'],
      S('Terminam em -e: só + d'),
      ['live', 'lived', '/d/', 'morar, viver'], ['like', 'liked', '/t/', 'gostar'], ['love', 'loved', '/d/', 'amar'],
      ['hate', 'hated', '/ɪd/', 'odiar'], ['use', 'used', '/d/', 'usar'], ['move', 'moved', '/d/', 'mudar, mover'],
      ['close', 'closed', '/d/', 'fechar'], ['dance', 'danced', '/t/', 'dançar'], ['arrive', 'arrived', '/d/', 'chegar'],
      ['decide', 'decided', '/ɪd/', 'decidir'], ['change', 'changed', '/d/', 'mudar, trocar'], ['smile', 'smiled', '/d/', 'sorrir'],
      S('Consoante + y: troca por -ied'),
      ['study', 'studied', '/d/', 'estudar'], ['try', 'tried', '/d/', 'tentar'], ['cry', 'cried', '/d/', 'chorar'],
      ['carry', 'carried', '/d/', 'carregar'], ['worry', 'worried', '/d/', 'preocupar-se'], ['marry', 'married', '/d/', 'casar'],
      S('Dobram a última letra', 'Sílaba curta: consoante + vogal + consoante.'),
      ['stop', 'stopped', '/t/', 'parar'], ['plan', 'planned', '/d/', 'planejar'], ['drop', 'dropped', '/t/', 'deixar cair'],
      ['shop', 'shopped', '/t/', 'fazer compras'], ['prefer', 'preferred', '/d/', 'preferir'],
    ],
  },
  {
    id: 'irregular',
    group: 'Verbos',
    title: 'Verbos irregulares',
    subtitle: 'Go, went, gone: separados por padrão',
    cols: ['Inglês', 'Passado', 'Particípio', 'Português'],
    en: [0, 1, 2],
    hide: [1, 2],
    tips: [
      'Passado conta o que aconteceu: I went to Rio last year.',
      'Particípio vem depois de have e na voz passiva: I have gone. It was made in Brazil.',
      'Estude por grupo. Verbos com o mesmo padrão grudam juntos: drink, drank, drunk; sing, sang, sung; swim, swam, swum.',
      'Read se escreve igual nas três formas, mas o passado e o particípio se pronunciam “red”.',
      'Use o modo teste: esconda as colunas e tente lembrar antes de tocar.',
    ],
    rows: [
      S('As três formas iguais'),
      ['cut', 'cut', 'cut', 'cortar'], ['put', 'put', 'put', 'colocar'], ['let', 'let', 'let', 'deixar'], ['set', 'set', 'set', 'definir, pôr'],
      ['hit', 'hit', 'hit', 'bater'], ['hurt', 'hurt', 'hurt', 'machucar, doer'], ['cost', 'cost', 'cost', 'custar'],
      ['shut', 'shut', 'shut', 'fechar'], ['quit', 'quit', 'quit', 'largar, desistir'], ['read', 'read', 'read', 'ler'],
      S('Passado igual ao particípio'),
      ['buy', 'bought', 'bought', 'comprar'], ['bring', 'brought', 'brought', 'trazer'], ['think', 'thought', 'thought', 'pensar'],
      ['teach', 'taught', 'taught', 'ensinar'], ['catch', 'caught', 'caught', 'pegar'], ['fight', 'fought', 'fought', 'brigar, lutar'],
      ['have', 'had', 'had', 'ter'], ['make', 'made', 'made', 'fazer'], ['say', 'said', 'said', 'dizer'], ['pay', 'paid', 'paid', 'pagar'],
      ['tell', 'told', 'told', 'contar, dizer'], ['sell', 'sold', 'sold', 'vender'], ['find', 'found', 'found', 'achar'],
      ['sit', 'sat', 'sat', 'sentar'], ['stand', 'stood', 'stood', 'ficar em pé'], ['understand', 'understood', 'understood', 'entender'],
      ['keep', 'kept', 'kept', 'manter, guardar'], ['sleep', 'slept', 'slept', 'dormir'], ['feel', 'felt', 'felt', 'sentir'],
      ['leave', 'left', 'left', 'sair, deixar'], ['meet', 'met', 'met', 'conhecer, encontrar'], ['send', 'sent', 'sent', 'enviar'],
      ['spend', 'spent', 'spent', 'gastar, passar (tempo)'], ['build', 'built', 'built', 'construir'], ['lend', 'lent', 'lent', 'emprestar'],
      ['lose', 'lost', 'lost', 'perder'], ['win', 'won', 'won', 'ganhar, vencer'], ['hear', 'heard', 'heard', 'ouvir'],
      ['hold', 'held', 'held', 'segurar'], ['mean', 'meant', 'meant', 'significar'], ['get', 'got', 'got / gotten', 'conseguir, pegar'],
      S('Particípio igual ao infinitivo'),
      ['come', 'came', 'come', 'vir'], ['become', 'became', 'become', 'tornar-se'], ['run', 'ran', 'run', 'correr'],
      S('As três formas diferentes'),
      ['be', 'was / were', 'been', 'ser, estar'], ['do', 'did', 'done', 'fazer'], ['go', 'went', 'gone', 'ir'],
      ['see', 'saw', 'seen', 'ver'], ['eat', 'ate', 'eaten', 'comer'], ['take', 'took', 'taken', 'pegar, levar'],
      ['give', 'gave', 'given', 'dar'], ['write', 'wrote', 'written', 'escrever'], ['speak', 'spoke', 'spoken', 'falar'],
      ['drive', 'drove', 'driven', 'dirigir'], ['ride', 'rode', 'ridden', 'andar (de bike, cavalo)'], ['choose', 'chose', 'chosen', 'escolher'],
      ['forget', 'forgot', 'forgotten', 'esquecer'], ['forgive', 'forgave', 'forgiven', 'perdoar'], ['know', 'knew', 'known', 'saber, conhecer'],
      ['grow', 'grew', 'grown', 'crescer'], ['throw', 'threw', 'thrown', 'jogar, arremessar'], ['fly', 'flew', 'flown', 'voar'],
      ['draw', 'drew', 'drawn', 'desenhar'], ['show', 'showed', 'shown', 'mostrar'], ['break', 'broke', 'broken', 'quebrar'],
      ['wake', 'woke', 'woken', 'acordar'], ['wear', 'wore', 'worn', 'vestir, usar'], ['steal', 'stole', 'stolen', 'roubar'],
      ['fall', 'fell', 'fallen', 'cair'], ['hide', 'hid', 'hidden', 'esconder'], ['bite', 'bit', 'bitten', 'morder'],
      ['shake', 'shook', 'shaken', 'sacudir, apertar (mão)'], ['freeze', 'froze', 'frozen', 'congelar'], ['rise', 'rose', 'risen', 'subir'],
      S('Mesmo padrão: i, a, u'),
      ['begin', 'began', 'begun', 'começar'], ['drink', 'drank', 'drunk', 'beber'], ['swim', 'swam', 'swum', 'nadar'],
      ['sing', 'sang', 'sung', 'cantar'], ['ring', 'rang', 'rung', 'tocar (campainha)'],
    ],
  },
  {
    id: 'calendar',
    group: 'Para consultar',
    title: 'Dias, meses e estações',
    subtitle: 'Monday, January, summer',
    cols: ['Inglês', 'Português'],
    en: [0],
    hide: [0],
    tips: [
      'Dias e meses começam sempre com letra maiúscula: Monday, May.',
      'Preposições: on Monday, in May, in the summer, at night.',
      'Weekend = fim de semana. Weekday = dia útil.',
    ],
    rows: [
      S('Dias da semana'),
      ['Monday', 'segunda-feira'], ['Tuesday', 'terça-feira'], ['Wednesday', 'quarta-feira'], ['Thursday', 'quinta-feira'],
      ['Friday', 'sexta-feira'], ['Saturday', 'sábado'], ['Sunday', 'domingo'],
      S('Meses'),
      ['January', 'janeiro'], ['February', 'fevereiro'], ['March', 'março'], ['April', 'abril'], ['May', 'maio'], ['June', 'junho'],
      ['July', 'julho'], ['August', 'agosto'], ['September', 'setembro'], ['October', 'outubro'], ['November', 'novembro'], ['December', 'dezembro'],
      S('Estações'),
      ['spring', 'primavera'], ['summer', 'verão'], ['fall / autumn', 'outono'], ['winter', 'inverno'],
      S('Partes do dia'),
      ['morning', 'manhã'], ['noon', 'meio-dia'], ['afternoon', 'tarde'], ['evening', 'fim de tarde, noite'], ['night', 'noite'], ['midnight', 'meia-noite'],
    ],
  },
  {
    id: 'questions',
    group: 'Para consultar',
    title: 'Palavras de pergunta',
    subtitle: 'What, where, how much…',
    cols: ['Inglês', 'Português', 'Exemplo'],
    en: [0, 2],
    hide: [0],
    tips: [
      'A palavra de pergunta vem primeiro, depois o verbo auxiliar: Where do you live? What did she say?',
      'How much para o que não se conta (money, time). How many para o que se conta (people, days).',
      'Which é “qual” quando há poucas opções: Which one, the red or the blue?',
    ],
    rows: [
      ['what', 'o quê, qual', 'What is your name?'], ['which', 'qual (entre opções)', 'Which color do you prefer?'],
      ['who', 'quem', 'Who is that?'], ['whose', 'de quem', 'Whose bag is this?'], ['where', 'onde', 'Where do you live?'],
      ['when', 'quando', 'When is your birthday?'], ['why', 'por quê', 'Why are you late?'], ['how', 'como', 'How are you?'],
      ['how much', 'quanto (não contável)', 'How much is it?'], ['how many', 'quantos', 'How many kids do you have?'],
      ['how old', 'quantos anos', 'How old are you?'], ['how long', 'quanto tempo', 'How long does it take?'],
      ['how often', 'com que frequência', 'How often do you exercise?'], ['how far', 'qual a distância', 'How far is the airport?'],
      ['what time', 'a que horas', 'What time does it start?'],
    ],
  },
  {
    id: 'inonat',
    group: 'Para consultar',
    title: 'In, on, at',
    subtitle: 'Tempo e lugar',
    cols: ['Preposição', 'Quando usar', 'Exemplos'],
    en: [0, 2],
    hide: [0],
    tips: [
      'Pense em funil: in é o maior (mês, ano, cidade), on é médio (dia, data, rua), at é o ponto exato (hora, endereço).',
      'Sem preposição: today, tomorrow, yesterday, this week, next Monday, last year.',
    ],
    rows: [
      S('Tempo'),
      ['at', 'horas e momentos exatos', 'at 7 o’clock, at noon, at night'],
      ['on', 'dias e datas', 'on Monday, on May 10th, on my birthday'],
      ['in', 'meses, anos, estações e partes do dia', 'in May, in 2025, in the summer, in the morning'],
      S('Lugar'),
      ['at', 'ponto específico ou endereço', 'at home, at work, at the bus stop'],
      ['on', 'superfície, rua e transporte', 'on the table, on Main Street, on the bus'],
      ['in', 'dentro, cidade e país', 'in the box, in the car, in Brazil'],
    ],
  },
];

export const TABLE_BY_ID: Record<string, RefTable> = Object.fromEntries(TABLES.map((t) => [t.id, t]));

/** Texto falado de uma linha: as colunas em inglês, sem repetir formas iguais. */
export function rowSpeech(t: RefTable, row: string[]): string {
  const parts: string[] = [];
  for (const i of t.en) {
    const v = (row[i] ?? '').replace(/\s*\([^)]*\)/g, '').trim();
    if (v && v !== '—') parts.push(v);
  }
  return parts.join(', ');
}

export function tableAudioTexts(): string[] {
  const out = new Set<string>();
  for (const t of TABLES) for (const r of t.rows) if (Array.isArray(r)) { const s = rowSpeech(t, r); if (s) out.add(s); }
  return [...out];
}
