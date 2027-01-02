# Ferramentas de conteúdo

- `content/helpers.py` e `content/insert.py`: escrevem unidades de Fundamentos (C, F, B, D, L, W) e as inserem em `src/data/basicUnits.ts` depois de uma unidade âncora. `python3 tools/content/insert.py spec.py '[["u310","u356"]]'`.
- `audio/audiotexts.vitest.ts`: copie para `src/lib/zz.test.ts` e rode com `OUT=textos.json npx vitest run src/lib/zz.test.ts` para listar todas as frases que o app fala.
- `audio/gen.py`: grava as frases com a voz Piper `en_US-lessac-high` (baixe o `.onnx` e o `.onnx.json` de huggingface.co/rhasspy/piper-voices). `audio/pack.py` acrescenta as gravações novas em pacotes novos de `public/audio` e atualiza `index.json` e `AUDIO_VERSION`.
- `e2e/dump.vitest.ts` gera `ex.json` e `lessons.json`; `e2e/e2e-play.cjs` joga as fases de unidades com o app rodando em `vite preview` na porta 4173.
