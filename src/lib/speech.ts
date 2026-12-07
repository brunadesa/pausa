/**
 * Reconhecimento de voz para os exercícios de fala, em camadas:
 * 1. ditado do Claude (página publicada no claude.ai, Chrome/desktop);
 * 2. reconhecimento do próprio navegador (Chrome, Edge, Safari);
 * 3. nenhum: a tela oferece "fale e compare com o modelo" ou digitar.
 * O app nunca recebe o áudio, só o texto reconhecido.
 */

type State = 'idle' | 'starting' | 'listening' | 'finishing';
interface Dictation {
  start(o?: { language?: string }): Promise<void>;
  stop(): Promise<void>;
  onPartial(h: (e: { text: string }) => void): () => void;
  onFinal(h: (e: { text: string }) => void): () => void;
  onState(h: (e: { state: State; reason?: string }) => void): () => void;
}

interface BrowserRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onstart?: (() => void) | null;
}

let dictation: Dictation | null = null;
let claudeOff = false; // ditado indisponível em inglês ou recusado
let browserOff = false; // navegador bloqueou o microfone

/** Carrega o ditado do Claude com antecedência (start() precisa ser síncrono ao toque). */
export async function preloadDictation() {
  const rt = (window as unknown as { claude?: { use(n: string): Promise<unknown> } }).claude;
  if (!rt || typeof rt.use !== 'function') return;
  try {
    dictation = (await rt.use('dictation')) as Dictation | null;
  } catch {
    dictation = null;
  }
}

function browserCtor(): (new () => BrowserRecognition) | null {
  const w = window as unknown as { SpeechRecognition?: new () => BrowserRecognition; webkitSpeechRecognition?: new () => BrowserRecognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export type MicKind = 'claude' | 'browser' | null;

/** iPhone/iPad dentro do claude.ai (app ou Safari): o reconhecimento do sistema é bloqueado e trava em silêncio. */
const iosInFrame = (() => {
  try {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    return ios && window.self !== window.top;
  } catch {
    return false;
  }
})();

export function micKind(): MicKind {
  if (dictation && !claudeOff) return 'claude';
  if (browserCtor() && !browserOff && !iosInFrame) return 'browser';
  return null;
}

export interface ListenHandlers {
  onText(finalText: string, partial: string): void;
  onListening(on: boolean): void;
  /** Falha: `blocked` = sem permissão/sem suporte (a tela troca de modo); `retry` = tente de novo. */
  onError(kind: 'blocked' | 'retry', message: string): void;
}

export interface ListenSession {
  stop(): void;
}

/** Começa a ouvir. Chame direto do toque no botão, sem await antes. */
export function startListening(h: ListenHandlers): ListenSession | null {
  const kind = micKind();
  let finalText = '';
  let partial = '';
  const emit = () => h.onText(finalText.trim(), partial);

  if (kind === 'claude' && dictation) {
    const d = dictation;
    const offs = [
      d.onPartial(({ text }) => {
        partial = text;
        emit();
      }),
      d.onFinal(({ text }) => {
        finalText += text;
        partial = '';
        emit();
      }),
      d.onState(({ state, reason }) => {
        h.onListening(state !== 'idle');
        if (state === 'idle') {
          offs.forEach((o) => o());
          if (reason === 'unavailable' || reason === 'not_granted') claudeOff = true;
        }
      }),
    ];
    d.start({ language: 'en' }).catch((e: { code?: string }) => {
      const code = e?.code ?? 'upstream_error';
      h.onListening(false);
      if (code === 'unavailable' || code === 'not_granted') {
        claudeOff = true;
        h.onError(micKind() ? 'retry' : 'blocked', micKind() ? 'Vou usar o microfone do navegador. Toque de novo para falar.' : 'O microfone não está disponível aqui.');
      } else if (code === 'dismissed') h.onError('retry', 'Para falar, permita o uso do microfone quando o pedido aparecer.');
      else if (code !== 'stopped') h.onError('retry', 'Não consegui ouvir agora. Toque de novo para tentar.');
    });
    return { stop: () => void d.stop().catch(() => {}) };
  }

  const Ctor = browserCtor();
  if (kind === 'browser' && Ctor) {
    let rec: BrowserRecognition;
    try {
      rec = new Ctor();
    } catch {
      browserOff = true;
      h.onError('blocked', 'O microfone não está disponível aqui.');
      return null;
    }
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let gotSignal = false;
    rec.onstart = () => (gotSignal = true);
    rec.onresult = (e) => {
      gotSignal = true;
      partial = '';
      let fin = '';
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) fin += r[0].transcript + ' ';
        else partial += r[0].transcript;
      }
      finalText = fin;
      emit();
    };
    rec.onerror = (e) => {
      gotSignal = true;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
        browserOff = true;
        h.onError('blocked', 'O microfone não foi liberado nesta tela.');
      } else if (e.error === 'no-speech') h.onError('retry', 'Não ouvi nada. Toque no microfone e fale a frase.');
      else if (e.error !== 'aborted') h.onError('retry', 'Não consegui ouvir agora. Toque de novo para tentar.');
    };
    rec.onend = () => {
      gotSignal = true;
      // Alguns navegadores só entregam o parcial: trata como final.
      if (partial && !finalText) {
        finalText = partial;
        partial = '';
        emit();
      }
      h.onListening(false);
    };
    try {
      rec.start();
      h.onListening(true);
      // Nenhum sinal em 8 s: o microfone foi bloqueado sem aviso (comum dentro de iframes).
      setTimeout(() => {
        if (gotSignal) return;
        try {
          rec.abort();
        } catch {
          /* já parado */
        }
        browserOff = true;
        h.onListening(false);
        h.onError('blocked', 'O microfone não respondeu nesta tela.');
      }, 8000);
    } catch {
      h.onError('retry', 'Não consegui ouvir agora. Toque de novo para tentar.');
      return null;
    }
    return { stop: () => rec.stop() };
  }

  h.onError('blocked', 'O microfone não está disponível aqui.');
  return null;
}
