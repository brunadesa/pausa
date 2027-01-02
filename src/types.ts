// ---------- Conteúdo ----------
export type Level = 'A1' | 'A2' | 'B1' | 'B2';

export interface Example {
  en: string;
  pt: string;
}

interface BaseExercise {
  id: string;
  /** Instrução em português, curta. */
  instruction: string;
  /** Explicação de 1–2 frases mostrada quando a pessoa erra. */
  explain: string;
  /** Exemplo parecido, mostrado junto com a explicação. */
  example?: Example;
  /** Variante usada na revisão (outra frase ou contexto, mesmo ponto de ensino). */
  alt?: Exercise;
}

/** Compreensão: o que significa / o que a pessoa quer dizer. */
export interface ChoiceExercise extends BaseExercise {
  type: 'choice';
  /** Frase ou texto curto em inglês (ou pergunta). */
  prompt?: string;
  /** Contexto opcional (placa, mensagem, e-mail). */
  context?: string;
  /** Pergunta sobre o contexto. */
  question?: string;
  options: string[];
  /** Índice da opção correta em `options` (as opções são embaralhadas na tela). */
  answer: number;
}

/** Vocabulário em contexto: completar a lacuna (use ___ na frase). */
export interface FillExercise extends BaseExercise {
  type: 'fill';
  sentence: string;
  translation?: string;
  options: string[];
  answer: number;
}

/** Montagem de frase com blocos. */
export interface BuildExercise extends BaseExercise {
  type: 'build';
  /** Frase em português a ser montada em inglês. */
  source: string;
  /** Palavras da resposta-modelo, na ordem correta. */
  tiles: string[];
  /** Palavras extras para despistar. */
  distractors?: string[];
  /** Pontuação final da resposta-modelo (só para exibição). */
  end?: string;
  /** Outras respostas aceitas (texto livre, normalizado na checagem). */
  accept?: string[];
}

/** Escrita curta. */
export interface WriteExercise extends BaseExercise {
  type: 'write';
  source: string;
  /** Resposta-modelo, exibida como correção. */
  model: string;
  /** Variações equivalentes aceitas. */
  accept?: string[];
  hint?: string;
}

/** Diálogo com escolha de resposta. */
export interface DialogueExercise extends BaseExercise {
  type: 'dialogue';
  scene: string;
  lines: { who: string; text: string }[];
  options: string[];
  answer: number;
}

/** Escuta (com alternativa de leitura quando não há áudio). */
export interface ListenExercise extends BaseExercise {
  type: 'listen';
  audio: string;
  question: string;
  options: string[];
  answer: number;
}

/** Fala: a pessoa diz a frase em voz alta e o app compara com o modelo. */
export interface SpeakExercise extends BaseExercise {
  type: 'speak';
  /** Frase-modelo em inglês. */
  text: string;
  /** Tradução em português (no A2/B1 a pessoa vê só ela e diz em inglês). */
  source?: string;
  /** Outras frases aceitas. */
  accept?: string[];
}

export type Exercise =
  | SpeakExercise
  | ChoiceExercise
  | FillExercise
  | BuildExercise
  | WriteExercise
  | DialogueExercise
  | ListenExercise;

export type ExerciseType = Exercise['type'];

export interface Lesson {
  id: string;
  title: string;
  goal: string;
  /** core = trilha principal; work = bônus opcional de inglês profissional. */
  kind: 'core' | 'work';
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  level: Level;
  title: string;
  objective: string;
  /** 0 = instruções em PT; 1 = PT + EN; 2 = EN em destaque + PT. */
  englishLevel: 0 | 1 | 2;
  art: 'cafe' | 'city' | 'talk' | 'phone' | 'travel' | 'meeting' | 'legal' | 'people' | 'home' | 'shop' | 'fun' | 'nature' | 'food' | 'story' | 'news' | 'culture' | 'health' | 'world' | 'dream' | 'fix' | 'mood' | 'party' | 'sport' | 'money' | 'clock' | 'pets' | 'study' | 'planet' | 'wifi' | 'move' | 'friends' | 'science' | 'hello' | 'abc' | 'numbers' | 'verbs' | 'days' | 'colors' | 'family' | 'pronouns' | 'months' | 'meal' | 'clothes' | 'body' | 'house' | 'animals' | 'jobs' | 'town' | 'transport' | 'weather' | 'questions' | 'opposites' | 'routine' | 'school' | 'hobbies' | 'bag' | 'feelings' | 'medkit' | 'ball' | 'suitcase' | 'leaf' | 'articles' | 'possessive' | 'faces' | 'thereis' | 'prepositions' | 'chores' | 'can' | 'past' | 'restaurant' | 'kitchen' | 'cash' | 'care' | 'directions' | 'cake' | 'dodoes' | 'now' | 'plans' | 'compare' | 'mobile' | 'movies' | 'airport' | 'meet' | 'didyou' | 'some' | 'polite' | 'should' | 'help' | 'holidays' | 'repair' | 'opinion' | 'ever' | 'will' | 'connect' | 'pharmacy' | 'bank' | 'delivery' | 'rent' | 'healthy' | 'wasdoing' | 'edving' | 'calendar' | 'car' | 'grocery' | 'beach' | 'kids' | 'vet' | 'adverbs' | 'enough' | 'already' | 'packs' | 'salon' | 'hotel' | 'invite' | 'laptop' | 'since' | 'gym' | 'smalltalk' | 'garden' | 'ifclause' | 'returns' | 'measure' | 'neighbors' | 'usedto' | 'passive' | 'phrasal' | 'brazil' | 'taxi' | 'museum' | 'sleep' | 'texting' | 'superlative' | 'someone' | 'verbing' | 'said' | 'wedding' | 'laundry' | 'train' | 'market' | 'myself' | 'wish' | 'timeline' | 'whatlike' | 'bakery' | 'post' | 'recipe' | 'teacher' | 'could' | 'tags' | 'maybe' | 'dentist' | 'camping' | 'video' | 'bills' | 'thanks' | 'perfect' | 'who' | 'both' | 'theater' | 'hospital' | 'interview' | 'storm' | 'complain' | 'metoo' | 'agenda' | 'makedo' | 'get' | 'passport' | 'soccer' | 'decor' | 'music' | 'haveto' | 'howlong' | 'call' | 'rentcar' | 'library' | 'office' | 'adjorder' | 'allergy' | 'timeprep' | 'suggest' | 'imperative' | 'airbnb' | 'social' | 'park' | 'elderly' | 'baby' | 'wouldlike' | 'eyes' | 'still' | 'pairs' | 'roadtrip' | 'running' | 'gadgets' | 'volunteer' | 'beenwaiting' | 'slang' | 'regret' | 'plane' | 'support' | 'usholidays' | 'dinner' | 'glasses' | 'sosuch' | 'intens' | 'movement' | 'less' | 'spa' | 'date' | 'swim' | 'sweets' | 'pastperf' | 'makelet' | 'take' | 'although' | 'bike' | 'bbq' | 'yoga' | 'photo' | 'adjprep' | 'indirect' | 'havedone' | 'have' | 'cruise' | 'lostfound' | 'secondhand' | 'boardgame' | 'rather' | 'getused' | 'whatever' | 'ontime' | 'classroom' | 'dance' | 'snow' | 'pub' | 'hadbetter' | 'mind' | 'supposed' | 'eachother' | 'delay' | 'flu' | 'farm' | 'surprise' | 'whocalled' | 'gerund' | 'alsotoo' | 'adopt' | 'packing' | 'binge' | 'stolen' | 'driving' | 'purpose' | 'asas' | 'whatto' | 'wine' | 'crafts' | 'helpers' | 'therapy' | 'worldfood' | 'aboutto' | 'keepstop' | 'cantstand' | 'phoneplan' | 'guests' | 'kidstrip' | 'tattoo' | 'late' | 'saytell' | 'eachevery' | 'sequence' | 'scam' | 'recycle' | 'firstday' | 'checkup' | 'raise' | 'unless' | 'even' | 'twoobj' | 'go' | 'locked' | 'insurance' | 'abroad' | 'gaming' | 'futcont' | 'thinkso' | 'wow' | 'negq' | 'bookclub' | 'homeoffice' | 'physio' | 'skincare' | 'themore' | 'worth' | 'other' | 'eitheror' | 'pediatric' | 'tripplan' | 'comedy' | 'retire' | 'simplecont' | 'wasgoing' | 'instead' | 'most' | 'pizza' | 'buycar' | 'roomservice' | 'butcher' | 'prepend' | 'passive2' | 'phrasal2' | 'illdo' | 'callcenter' | 'renovation' | 'fishing' | 'networking' | 'oneones' | 'wantyou' | 'comeexp' | 'certainty' | 'cookclass' | 'jewelry' | 'carwash' | 'vaccine' | 'whileduring' | 'whose' | 'untilby' | 'hearsay' | 'makeup' | 'bowling' | 'surf' | 'escaperoom' | 'musthave' | 'miss' | 'examples' | 'keepexp' | 'kidsparty' | 'waterpark' | 'painting' | 'lostbag' | 'makeexp' | 'mean' | 'turnexp' | 'laterearlier' | 'mealprep' | 'appliance' | 'picnic' | 'busstop' | 'react' | 'bytheway' | 'fillers' | 'reunion' | 'inlaws' | 'localtips' | 'seatmate' | 'waitfor' | 'startend' | 'actually' | 'funfunny' | 'guitar' | 'nutrition' | 'boat' | 'newyear' | 'myown' | 'becauseof' | 'whatwhich' | 'senses' | 'fastfood' | 'stadium' | 'lostphone' | 'aquarium';
  /** basics = seção Fundamentos, antes do A1 (nível A1, começa do zero). */
  section?: 'basics';
  /** core = trilha básica; pro = inglês profissional (unidades independentes). */
  track?: 'core' | 'pro';
  lessons: Lesson[];
}

// ---------- Estado salvo ----------
export interface ReviewItem {
  baseId: string;
  box: number; // 0..5 (5 = dominado)
  due: number; // timestamp
  wrongs: number;
  reviews: number;
  lastWrongAt: number;
  mastered: boolean;
}

export type SessionKind = 'lesson' | 'quick' | 'review' | 'speak';

export interface SessionItem {
  /** Id do exercício mostrado (pode ser a variante). */
  exId: string;
  /** Id do exercício-base (chave da revisão). */
  baseId: string;
  source: 'lesson' | 'review' | 'retry';
}

export interface ItemResult {
  exId: string;
  baseId: string;
  source: SessionItem['source'];
  correct: boolean;
}

export interface Pending {
  correct: boolean;
  /** Resposta dada (texto) — para mostrar na correção. */
  given: string;
  /** Resposta correta aceita que bateu, se diferente da modelo. */
  matched?: string;
}

export interface Session {
  id: string;
  kind: SessionKind;
  lessonId?: string;
  minutes?: number;
  items: SessionItem[];
  index: number;
  results: ItemResult[];
  pending: Pending | null;
  startedAt: number;
}

export interface SessionResult {
  sessionId: string;
  kind: SessionKind;
  lessonId?: string;
  xpEarned: number;
  correct: number;
  total: number;
  perfect: boolean;
  toReview: string[]; // baseIds
  newAchievements: string[];
  goalReachedNow: boolean;
  leveledUp: boolean;
  finishedAt: number;
  /** XP do jogo bônus do fim da fase (quando jogado até o fim). */
  bonusXp?: number;
}

export type View =
  | { name: 'home' }
  | { name: 'map' }
  | { name: 'review' }
  | { name: 'profile' }
  | { name: 'translate' }
  | { name: 'session' }
  | { name: 'result' }
  | { name: 'bonus' }
  | { name: 'game'; game: GameId };

// ---------- Jogos ----------
export type GameId = 'truefalse' | 'pairs' | 'category' | 'opposites';

export interface GameStats {
  /** Recorde de cada jogo (acertos em 60 segundos). */
  best: Record<GameId, number>;
  played: number;
}

export interface Prefs {
  sound: boolean;
  motion: 'system' | 'reduce' | 'full';
  dailyGoal: number;
  workTheme: boolean;
  audioExercises: boolean;
  /** Exercícios de fala com microfone (desligado: viram escrita). */
  speaking: boolean;
}

/** Cartão de memorização: caixa (0–5), próxima revisão (AAAA-MM-DD) e vezes revisado. */
export interface CardState {
  box: number;
  due: string;
  seen: number;
}

/** Resultado de uma prova (de etapa ou do mês). */
export interface ExamRecord {
  kind: 'stage' | 'monthly';
  /** Chave da etapa, nas provas de etapa. */
  key?: string;
  label: string;
  at: number;
  score: number;
  total: number;
}

export interface ExamState {
  /** Melhor nota (0–100) de cada etapa e se já foi aprovada (70% ou mais). */
  stages: Record<string, { best: number; at: number; tries: number }>;
  history: ExamRecord[];
}

export interface AppState {
  version: 1;
  onboarded: boolean;
  startLevel: Level;
  prefs: Prefs;
  xp: number;
  completedLessons: Record<string, { times: number; lastAt: number; perfect: boolean }>;
  rewardedSessions: string[];
  daily: Record<string, number>;
  streak: { count: number; lastDay: string | null; best: number };
  errors: Record<string, ReviewItem>;
  achievements: Record<string, number>;
  activeSession: Session | null;
  lastResult: SessionResult | null;
  view: View;
  stats: { answered: number; correct: number; fixedInReview: number; sessions: number };
  games: GameStats;
  /** Cartões de memorização das etapas (repetição espaçada). */
  cards: Record<string, CardState>;
  exams: ExamState;
}
