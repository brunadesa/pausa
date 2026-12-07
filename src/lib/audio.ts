/**
 * Voz (para ouvir as frases) e efeitos sonoros curtos, ambos opcionais.
 * Voz, em camadas:
 * 1. voz do Claude (página publicada no claude.ai): funciona dentro do claude.ai,
 *    onde a voz do navegador costuma ficar muda;
 * 2. voz do próprio navegador (fora do claude.ai ou onde a do Claude não existe);
 * 3. nenhuma: as escutas viram leitura.
 */
import { AUDIO_VERSION } from '../data/audioVersion';

type ClaudeTts = {
  speak(text: string, o?: { rate?: number; language?: string }): Promise<{ playedMs: number }>;
  stop(): Promise<void>;
};

let claudeTts: ClaudeTts | null = null;
let claudeTtsOff = false; // a pessoa desligou a leitura em voz alta deste app
let ttsReady: Promise<void> | null = null;

/** Carrega a voz do Claude com antecedência (o play precisa sair direto do toque). */
export function preloadVoice(): Promise<void> {
  ttsReady ??= (async () => {
    void loadClipIndex();
    const rt = (window as unknown as { claude?: { use(n: string): Promise<unknown> } }).claude;
    if (!rt || typeof rt.use !== 'function') return;
    try {
      claudeTts = (await rt.use('tts')) as ClaudeTts | null;
    } catch {
      claudeTts = null;
    }
  })();
  return ttsReady;
}

function browserVoice(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

// ---------- gravações embutidas (tocam no iPhone e no app do Claude no celular)
type ClipRef = [pack: number, offset: number, length: number];
let clipIndex: Record<string, ClipRef> | null = null;
let clipIndexFailed = false;
let clipIndexReq: Promise<void> | null = null;
const packs = new Map<number, Promise<ArrayBuffer | null>>();
const clipUrls = new Map<string, string>();
let player: HTMLAudioElement | null = null;
let endClip: ((ok: boolean) => void) | null = null;

const assetUrl = (p: string) => new URL(p, document.baseURI).toString();

function loadClipIndex(): Promise<void> {
  clipIndexReq ??= fetch(assetUrl(`audio/index.json?v=${AUDIO_VERSION}`))
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((j: Record<string, ClipRef>) => {
      clipIndex = j;
    })
    .catch(() => {
      clipIndexFailed = true;
    });
  return clipIndexReq;
}

function loadPack(n: number): Promise<ArrayBuffer | null> {
  let p = packs.get(n);
  if (!p) {
    p = fetch(assetUrl(`audio/p${n}.mp3?v=${AUDIO_VERSION}`))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .catch(() => null);
    p.then((b) => b === null && packs.delete(n)); // tenta de novo depois
    packs.set(n, p);
  }
  return p;
}

async function clipUrl(text: string): Promise<string | null> {
  const hit = clipUrls.get(text);
  if (hit) return hit;
  await loadClipIndex();
  const ref = clipIndex?.[text];
  if (!ref) return null;
  const buf = await loadPack(ref[0]);
  if (!buf) return null;
  const url = URL.createObjectURL(new Blob([buf.slice(ref[1], ref[1] + ref[2])], { type: 'audio/mpeg' }));
  clipUrls.set(text, url);
  return url;
}

/** Baixa com antecedência as gravações destas frases (o toque toca na hora). */
export function prepareSpeech(texts: (string | undefined)[]) {
  for (const t of texts) if (t) void clipUrl(t);
}

const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABwAAA2AAVVVVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxcY6Ojo6Ojo6Ojo6Ojo6Oqqqqqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fHx8fj4+Pj4+Pj4+Pj4+Pj4///////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEIAAAAAAAAANgmVBi7QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';

/** Desbloqueia o tocador no primeiro toque (iOS só deixa tocar depois de um toque). */
function unlockPlayer() {
  if (player || typeof Audio === 'undefined') return;
  mediaSession();
  player = new Audio();
  player.preload = 'auto';
  player.setAttribute('playsinline', '');
  player.src = SILENT;
  void player.play().catch(() => {});
}

/** Pede ao iPhone para tratar a voz como mídia (toca mesmo com a chave de silencioso, iOS 16.4+). */
function mediaSession() {
  try {
    const nav = navigator as unknown as { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') nav.audioSession.type = 'playback';
  } catch {
    /* sem suporte */
  }
}
if (typeof navigator !== 'undefined') mediaSession();
if (typeof window !== 'undefined') {
  const once = () => {
    unlockPlayer();
    window.removeEventListener('pointerdown', once, true);
    window.removeEventListener('touchend', once, true);
  };
  window.addEventListener('pointerdown', once, true);
  window.addEventListener('touchend', once, true);
}

function playClip(url: string, rate: number): Promise<boolean> {
  mediaSession();
  unlockPlayer();
  const a = player;
  if (!a) return Promise.resolve(false);
  endClip?.(true); // a frase anterior foi interrompida de propósito
  return new Promise((resolve) => {
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      if (endClip === finish) endClip = null;
      a.onended = a.onerror = null;
      resolve(ok);
    };
    endClip = finish;
    a.pause();
    a.src = url;
    a.playbackRate = rate < 0.8 ? 0.75 : 1;
    (a as unknown as { preservesPitch?: boolean }).preservesPitch = true;
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    a.play().catch((e: { name?: string }) => {
      lastResult = e?.name === 'NotAllowedError' ? 'gesture' : 'fail';
      finish(false);
    });
  });
}

/** Dentro do claude.ai (iframe), a voz do navegador não é confiável. */
const inFrame = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

export type VoiceKind = 'claude' | 'clips' | 'browser' | null;
export function voiceKind(): VoiceKind {
  if (claudeTts && !claudeTtsOff) return 'claude';
  if (claudeTtsOff) return null; // a pessoa desligou: não falar de outro jeito
  if (!clipIndexFailed && typeof Audio !== 'undefined') return 'clips';
  return browserVoice() ? 'browser' : null;
}

export function speechSupported(): boolean {
  return voiceKind() !== null;
}

export type SpeakResult = 'ok' | 'gesture' | 'off' | 'fail';
let lastResult: SpeakResult = 'ok';
/** Motivo da última falha de fala (para a tela explicar). */
export const lastSpeakResult = () => lastResult;

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === 'en-US' && /natural|google|samantha|aria|jenny/i.test(v.name)) ??
    voices.find((v) => v.lang === 'en-US') ??
    voices.find((v) => v.lang.startsWith('en'))
  );
}

function speakBrowser(text: string, rate: number): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      synth.resume?.();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      const v = pickVoice();
      if (v) u.voice = v;
      let started = false;
      u.onstart = () => (started = true);
      u.onend = () => resolve(true);
      u.onerror = () => resolve(false);
      synth.speak(u);
      // Sem sinal de início em 2,5 s: a voz não saiu (comum dentro de iframes).
      setTimeout(() => {
        if (!started && !synth.speaking) resolve(false);
      }, 2500);
      // Alguns navegadores nunca disparam onend; não travar a interface.
      setTimeout(() => resolve(true), Math.max(4000, text.length * 110));
    } catch {
      resolve(false);
    }
  });
}

/** Fala o texto em inglês. Resolve false se não houver voz ou ocorrer erro (veja lastSpeakResult). */
export async function speak(text: string, rate = 0.92): Promise<boolean> {
  const kind = voiceKind();
  if (kind === 'claude' && claudeTts) {
    try {
      // A voz do Claude já é pausada; a velocidade "lenta" do app vira 0,75.
      await claudeTts.speak(text, { language: 'en', rate: Math.min(1.5, Math.max(0.7, rate < 0.8 ? 0.75 : rate + 0.03)) });
      lastResult = 'ok';
      return true;
    } catch (e) {
      const code = (e as { code?: string; reason?: string })?.code;
      const reason = (e as { reason?: string })?.reason;
      if (code === 'stopped' && reason !== 'upstream_error') {
        lastResult = 'ok'; // interrompido de propósito (outra frase, Parar, troca de tela)
        return true;
      }
      if (code === 'not_granted') {
        claudeTtsOff = true;
        lastResult = 'off';
      } else if (code === 'no_gesture' || code === 'busy') lastResult = 'gesture';
      else lastResult = 'fail';
      return false;
    }
  }
  if (kind === 'clips') {
    // Já baixada: toca ainda dentro do toque. Senão, baixa e toca (o tocador já foi liberado no 1º toque).
    const ready = clipUrls.get(text);
    const url = ready ?? (await clipUrl(text));
    if (url) {
      lastResult = 'ok';
      const ok = await playClip(url, rate);
      if (!ok && lastResult === 'ok') lastResult = 'fail';
      return ok;
    }
    // Frase sem gravação: tenta a voz do navegador.
  }
  if (kind === 'browser' || (kind === 'clips' && browserVoice())) {
    const ok = await speakBrowser(text, rate);
    lastResult = ok ? 'ok' : 'fail';
    return ok;
  }
  lastResult = 'off';
  return false;
}

export function stopSpeaking() {
  if (player && !player.paused) player.pause();
  endClip?.(true);
  if (claudeTts) void claudeTts.stop().catch(() => {});
  if (browserVoice()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* sem voz */
    }
  }
}

export const runningInFrame = inFrame;

let ctx: AudioContext | null = null;
function audioCtx(): AudioContext | null {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx ??= new AC();
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function tone(freqs: number[], step = 0.09, type: OscillatorType = 'sine', gain = 0.06) {
  const c = audioCtx();
  if (!c) return;
  const t0 = c.currentTime;
  freqs.forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = f;
    const start = t0 + i * step;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(gain, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + step * 1.8);
    o.connect(g).connect(c.destination);
    o.start(start);
    o.stop(start + step * 2);
  });
}

export const sfx = {
  correct: () => tone([660, 880]),
  wrong: () => tone([300, 240], 0.12, 'triangle', 0.05),
  complete: () => tone([523, 659, 784, 1047], 0.1),
};
