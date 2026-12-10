import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/nunito';
import '@fontsource-variable/fraunces';
import './styles.css';
import App from './App';
import { preloadDictation } from './lib/speech';
import { preloadVoice } from './lib/audio';
import { warmDictionary } from './lib/dictionary';

void preloadDictation();
void preloadVoice();

// Instalado no celular (fora do claude.ai): guarda o app e as gravações para funcionar offline.
let framed = true;
try {
  framed = window.top !== window.self;
} catch {
  /* iframe de outra origem */
}
if (import.meta.env.PROD && !framed && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js').catch(() => {});
    warmDictionary(); // fica guardado para o tradutor funcionar sem internet
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
