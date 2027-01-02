# Pausa · Inglês no seu intervalo

App web, pensado para o celular, que encaixa a prática de inglês em pequenas pausas do dia. Cada sessão é curta, o progresso fica salvo a cada resposta e você retoma do ponto em que parou.

Funciona sem login, sem chaves de API e sem serviços pagos. Tudo fica guardado no próprio aparelho (`localStorage`).

## Como rodar

Requer Node.js 20 ou superior.

```bash
cd pausa
```

```bash
npm install
```

```bash
npm run dev
```

Abra o endereço exibido (normalmente `http://localhost:5173`). Para testar no celular, conecte-o à mesma rede Wi-Fi e use o endereço "Network" que aparece no terminal.

Outros comandos:

```bash
npm run check      # checagem de tipos + testes automatizados
```

```bash
npm run build && npm run preview   # versão de produção
```

## O que tem nesta versão

- **Primeiro acesso:** escolha de nível (A1, A2, B1 ou B2) ou diagnóstico de 6 perguntas com sugestão de ponto de partida, meta diária e tema opcional de inglês profissional.
- **Início:** botão "Continuar lição" (retoma a sessão em andamento ou abre a próxima fase), prática rápida de 3, 5 ou 10 minutos (4, 7 ou 12 exercícios), meta do dia, nível e acesso à revisão.
- **Trilha principal:** 5 seções, 367 unidades e 1107 fases (2 delas bônus de trabalho), do alfabeto ao inglês com naturalidade. Cada unidade tem uma ilustração própria.
  - **Seção 1 · Fundamentos (do zero):** "Primeiras palavras" (olá e tchau, por favor e obrigada, objetos com a/an, this/that), "Alfabeto e soletrar" (letras de A a I, de J a Z, soletrar nome e e-mail), "Números" (0 a 10, 11 a 100 com -teen e -ty, idade, telefone e preço), "Cores" (cores básicas, tons claro e escuro, cores e roupas com wear), "Pronomes" (I/you/he/she/it/we/they, my/your/his/her/our/their, me/him/her/us/them), "Verbos essenciais" (to be afirmativo, perguntas e negativas, verbos do dia a dia no presente), "Perguntas básicas" (what e where, who e when, how, how much e how old), "Comidas e bebidas" (frutas e legumes, bebidas com some/a glass of/a cup of, refeições do dia, fome e sede), "Roupas" (peças de roupa, sapatos e acessórios com put on/take off, roupa para cada clima), "Compras básicas" (na loja com look for/try on, preço e pagamento, lista de compras com some/any), "Família" (pais e irmãos, avós, tios e primos, apresentar a família com o ’s de posse), "Sentimentos" (feliz, triste e cansada, por quê/porque, animar e acalmar alguém), "Casa" (cômodos com there is/there are, móveis e objetos, in/on/under/next to/behind), "Animais do dia a dia" (bichos de estimação, fazenda, zoológico com can/can't), "Partes do corpo" (cabeça e rosto, braços, mãos e pernas, dizer onde dói), "Saúde básica" (sintomas com have a cold/fever/headache, consulta e remédio com take, conselhos com should), "Opostos" (big/small/tall/long, new/old/young, expensive/cheap, easy/difficult, full/empty), "Escola" (material escolar, matérias com good at, frases da sala de aula), "Profissões" (quem é quem com a/an, onde e como trabalha, o que cada um faz), "Lugares da cidade" (lugares do bairro, perto/longe/em frente/entre, go to the… e go home), "Transporte" (meios de transporte com by/on foot, ônibus e metrô com get on/get off, quanto tempo leva), "Viagem básica" (mala e passaporte, reserva e quarto, passear como turista com how do I get to…), "Tempo e clima" (sol, chuva e vento com it's, as quatro estações, graus e previsão com going to), "Natureza" (céu, mar e montanha com there's, plantas e flores, proteger a natureza com recycle/turn off/save water), "Hobbies e tempo livre" (like/love + -ing, play/go/do, always/usually/sometimes/never), "Esportes" (nomes dos esportes, ganhar e perder com won/lost/tie, mexer o corpo com can e go for a walk), "Dias e horas" (dias da semana, horas cheias e meias, manhã, tarde e noite), "Rotina do dia" (acordar e se arrumar, trabalho e tarefas de casa, noite e hora de dormir), "Meses e dias do mês" (os 12 meses, números ordinais, datas e aniversários, com o formato americano mês/dia), mais 14 unidades: "Artigos e plural" (a/an, the, plurais regulares e irregulares), "Meu, seu, dele" (my/your, his/her, our/their), "Descrever pessoas" (cabelo e olhos, altura e idade, personalidade), "There is e there are" (afirmativa, pergunta e negativa, descrever a cidade), "Preposições de lugar" (in/on/under, next to/between/behind/in front of, in/on/at com lugares), "Tarefas de casa" (limpar e arrumar, louça e roupa, dividir tarefas), "Restaurante e café" (pedir mesa, fazer o pedido, pagar a conta), "Cozinha e receitas" (utensílios, verbos de cozinha, uma receita simples), "Dinheiro e preços" (quanto custa, troco e cartão, economizar e gastar), "Pedir direções" (esquerda e direita, como chegar, ônibus, metrô e pontos de referência), "Can e can’t" (saber fazer, pedir permissão, habilidades), "Cuidados pessoais" (banho e dentes, cabelo e pele, se arrumar), "Aniversários e festas" (parabéns, convites, presentes e brindes) e "Passado simples básico" (was/were, verbos com -ed, irregulares como went/had/ate). Quem começa no A1 passa primeiro por aqui; o "Continuar lição" leva às fases de Fundamentos que faltam, mesmo para quem já avançou no A1.
  - **Seção 2 · Primeiros passos (A1):** "No café" (café, comida, conta e farmácia), "Prazer em conhecer" (apresentar-se, profissão, trocar contatos), "Família e casa" (família, casa, rotina), "Compras" (preços, roupas e tamanhos, mercado), "Pessoas e sentimentos" (como você está, aparência, personalidade) "Horas e datas" (dizer as horas, dias e compromissos, meses e datas) e "Celular e internet" (Wi‑Fi e bateria, mensagens e áudios, fotos).
  - **Seção 3 · No dia a dia (A2):** "Cidade e viagem" (direções, transporte, hotel e aeroporto, mais 1 fase bônus de trabalho), "Tempo livre" (gostos, fim de semana no passado, convites), "Clima e natureza" (tempo, estações, passeio ao ar livre), "Restaurante e cozinha" (reserva, pedido com restrições, receita em casa), "Festas e comemorações" (aniversário, feriados e tradições, presentes) "Animais" (seu bicho de estimação, veterinário, animais selvagens com comparativos e superlativos) e "Casa nova" (procurar um lugar, móveis e decoração, vizinhos).
  - **Seção 4 · Conversas de verdade (B1):** "Conversas rápidas" (small talk, planos, imprevistos e médico, mais 1 fase bônus de trabalho), "Histórias e lembranças" (passado contínuo, used to, present perfect), "Opiniões e atualidades" (notícias, vida digital, concordar e discordar), "Filmes, música e livros" (filmes e séries, música e shows, recomendações), "Esportes e jogos" (assistir ao jogo, praticar um esporte, grandes eventos com voz passiva) "Aprender e estudar" (aprender um idioma, cursos e aulas, dicas de estudo) e "Amizades e convivência" (fazer amigos, desculpas e mal-entendidos, dividir a casa).
  - **Seção 5 · Com naturalidade (B2):** "Saúde e bem-estar" (hábitos com present perfect contínuo, academia com be used to, conselhos), "Viagens e culturas" (perrengues com past perfect, costumes, descrever lugares), "Sonhos e escolhas" (second e third conditional, I wish, planos com future continuous e future perfect), "Resolver problemas" (reclamar com educação, consertos com get something done, pedidos delicados e perguntas indiretas), "Dinheiro e consumo" (orçamento, banco e app, compras online) "Planeta e cidade" (sustentabilidade com voz passiva, previsões sobre o futuro, vida urbana com I wish) e "Ciência e tecnologia" (inteligência artificial, privacidade online, descobertas com passiva impessoal e verbos de relato).

  As fases bônus são opcionais e não bloqueiam a trilha. As fases liberam em sequência, e as concluídas podem ser repetidas. Quem começa no A2, no B1 ou no B2 entra direto na seção correspondente. "Continuar lição" segue a partir da última fase concluída; unidades novas inseridas antes desse ponto ficam abertas no mapa, sem puxar a pessoa de volta.
- **Trilha 2 · Inglês profissional:** 4 unidades com 3 fases cada (12 fases), em inglês de nível B1. Cada unidade abre sozinha, sem depender da trilha básica; dentro dela, as fases liberam em sequência.
  - "Telefonemas e e-mails": atender, deixar recado, escrever e-mails, ligação ruim e videochamada.
  - "Viagem a trabalho": organizar a viagem, jantar de negócios, despesas e imprevistos.
  - "Reuniões com clientes": abrir a reunião, opinar e discordar com educação, fechar com próximos passos.
  - "Inglês jurídico básico": termos de contrato, leitura de cláusulas (shall, may, subject to, notwithstanding) e conversa com colegas estrangeiros, com atenção aos falsos cognatos (audience, sentence, jurisprudence, prescription).

  A trilha profissional aparece quando "Inglês profissional" está ligado no Perfil. As fases dela só entram na prática rápida depois de feitas.
- **Exercícios:** compreensão, vocabulário em contexto, montagem de frase, escrita curta, diálogo com escolhas e escuta. A voz usa, nesta ordem: a voz do Claude (computador), as gravações embutidas do app (`public/audio`, 1.221 frases em inglês americano geradas com Piper, voz lessac; funcionam no iPhone e no app do Claude no celular) e a voz do navegador. Sem áudio, a escuta vira leitura e a fase pode ser concluída do mesmo jeito.
- **Fala:** toda fase termina com um exercício de fala. No A1 você lê a frase em voz alta; no A2 e no B1 vê a frase em português e a diz em inglês (a frase em inglês fica escondida como dica). O app compara o que entendeu com o modelo, tolera pequenas falhas do reconhecimento e marca em coral as palavras que não reconheceu. Na tela inicial, o **Treino de fala** reúne 5 frases das fases já feitas.
  - O reconhecimento usa, nesta ordem: o ditado do Claude (página publicada, Chrome no computador ou Android), o reconhecimento de voz do navegador (desligado no iPhone/iPad dentro do claude.ai, onde ele trava sem aviso) e, sem nenhum dos dois, o modo "fale e compare com o modelo", com autoavaliação. Sempre dá para digitar ("Não posso falar agora").
  - O app recebe só o texto reconhecido, nunca o áudio. No Perfil é possível desligar a fala; aí os exercícios viram escrita.
  - Para escrever uma frase de fala própria numa fase, acrescente um exercício `type: 'speak'` com `text` (inglês) e `source` (português). Sem ele, a frase vem do exemplo do exercício de escrita.
- **Inglês progressivo:** no A1 as instruções vêm em português; no A2, em português com apoio em inglês; no B1 e no B2, em inglês com apoio em português.
- **Erros:** explicação curta e um exemplo parecido. O item errado volta no fim da sessão ("Nova chance") e entra em **Revisar meus erros**, onde reaparece com outra frase. Os intervalos crescem a cada acerto: no mesmo dia, depois de 1, 3, 7 e 16 dias, até ser dominado. Erros antigos também aparecem no meio das próximas lições e práticas rápidas.
- **Jogos de 60 segundos** (tela inicial, seção "Jogos"), montados com o conteúdo das fases já concluídas (se forem poucas, completam com as próximas da trilha):
  - **Certo ou errado:** alguém diz uma frase e aparece uma resposta; você decide se está certa. As erradas trazem deslizes comuns de quem fala português. Cada erro custa 3 segundos e abre a correção com o relógio pausado.
  - **Pares relâmpago:** ligar expressões em inglês às traduções, 5 por vez; a cada par certo entra um novo. Cada par errado custa 2 segundos.
  - **Caça-categoria:** aparece uma categoria (20 no total, do vocabulário dos Fundamentos) e as palavras caem; toca-se só nas que pertencem a ela. Tocar errado custa 2 segundos; deixar passar uma certa, 1. A cada 6 acertos a categoria muda e a queda acelera.
  - **Opostos em dupla:** ligar cada palavra ao seu oposto, tudo em inglês (60 pares, nunca duas leituras possíveis no mesmo tabuleiro). Cada dupla errada custa 2 segundos.
  - Cada partida rende de 3 a 15 XP, conta para a meta do dia e para a sequência, guarda o recorde e manda até 10 itens errados para "Revisar meus erros". Atalhos no teclado: setas esquerda (errada) e direita (certa).
- **Jogo no fim de cada fase:** depois do último exercício entra um jogo curto com o vocabulário da própria fase (pares “X” = tradução das explicações). São seis jogos que se revezam ao longo da trilha: jogo da memória, caça-palavras, ligar pares, letras embaralhadas, forca e ouça e toque (com gravações embutidas). Tem botão "Pular jogo"; quem joga até o fim ganha +5 XP (uma vez por sessão), e os erros do jogo não afetam a fase. Lógica em `src/lib/bonus.ts`, tela em `src/screens/BonusScreen.tsx`.
- **Tabelas:** na aba Revisar, segmento "Tabelas". São 92 tabelas de consulta (conversa: perguntas comuns, puxar conversa, reagir, agradecer, elogiar, pedir desculpas, pedir favores, quando não entender, convites, parabéns e votos, encerrar a conversa, restaurante e café; números cardinais e ordinais, say/tell/speak/talk, advérbios, sinônimos, escola e estudos, banco e dinheiro, viagem e aeroporto, gírias, sons que confundem, much e many, adjetivo + preposição, som do -s final, incontáveis, expressões com time, for/since/ago/until, dar opinião, formal ou informal, datas e anos, possessivo com 's, palavras do present perfect, tecnologia, esportes, cozinha e receitas, palavras de som igual, letras mudas, adjetivos fortes, verbos mais usados, os vários get, cores e formas, clima, animais, sentimentos, cidade e transporte, saúde e sintomas, expressões comuns, abreviações de mensagem, there is/there are, bored ou boring, descrever pessoas, formas de futuro, respostas curtas e tag questions, casa e cômodos, comida e bebida, roupas e acessórios, profissões, países e nacionalidades, artigos e demonstrativos, frases com if, voz passiva, discurso indireto, família, corpo humano, prefixos e sufixos, alfabeto e soletrar, frases do dia a dia, some/any/no/every, verbo + preposição, verbo + -ing ou to, plurais, make ou do, frequência, conectores, horas, dinheiro e medidas, tempos verbais, verbos modais, preposições de lugar, contrações, pronomes, verbo to be, adjetivos e opostos, comparativo e superlativo, verbos regulares com o som do -ed, verbos irregulares agrupados por padrão, phrasal verbs por tema, falsos cognatos, dias e meses, palavras de pergunta, in/on/at), com dicas, busca, áudio por linha e modo teste que esconde colunas. Dados em `src/data/tables.ts`, tela em `src/components/TablesView.tsx`.
- **Ficha e cartões das etapas:** cada etapa do mapa (10 unidades) tem uma **Ficha**, com o objetivo de cada fase, as dicas, as frases-modelo em inglês e português (com áudio e modo teste que esconde o inglês) e as palavras da unidade, e **Cartões** com repetição espaçada: português na frente, inglês no verso, "Lembrei" sobe o intervalo (1, 3, 7, 15 e 30 dias) e "Não lembrei" traz o cartão de volta no dia seguinte. Só entram cartões de fases concluídas. O mapa mostra o domínio de cada etapa e quantos cartões vencem hoje; a aba Revisar tem o segmento "Cartões", que junta os de todas as etapas. Código em `src/lib/cards.ts`, `src/lib/stages.ts` e `src/components/StageStudy.tsx`.
- **Provas:** a **prova de etapa** abre quando todas as fases de uma etapa estão concluídas: 20 questões das 10 unidades, misturadas, com mais escrita e escuta do que múltipla escolha, sem dicas nem correção durante. Com 70% ou mais, a etapa fica aprovada no mapa (guarda a melhor nota e as tentativas). A **prova do mês** libera depois de 12 fases concluídas e a cada 30 dias: 30 questões de tudo o que já foi estudado, com cerca de 60% do conteúdo visto há mais de duas semanas. Aparece na Trilha e, quando disponível, no Início. O resultado mostra a nota, a nota por habilidade, as unidades com mais erros e a correção com a regra de cada erro; os erros entram em "Meus erros". O Perfil guarda o histórico, com gráfico das provas do mês. Código em `src/lib/exams.ts`, `src/components/ExamView.tsx`, `MonthlyExam.tsx` e `ExamHistory.tsx`.
- **Tradutor:** aba "Traduzir" e ícone de tradução no topo de cada lição (abre por cima, sem sair da fase). Traduz inglês ⇄ português, detecta o idioma, mostra outros sentidos, toca o áudio em inglês, guarda as 12 últimas pesquisas e lista frases das lições que usam a palavra. No claude.ai usa o Claude; fora dele, o Google Tradutor (com MyMemory de reserva). Sem internet, usa o **dicionário embutido** (`public/dict/en-pt.json`, ~44 mil verbetes inglês → português e índice invertido português → inglês, somado ao vocabulário das lições): traduz palavras e expressões curtas, mostra a forma básica de verbos conjugados (*went* → *go*) e, com internet, aparece abaixo da tradução on-line. O arquivo é baixado em segundo plano e guardado pelo service worker. Gerado por `tools/build_dict.py` a partir do pacote npm `@langle/en-pt` (Wikcionário/Wiktionary, CC BY-SA 4.0), com correções manuais para palavras básicas. Código em `src/lib/translate.ts` e `src/components/Translator.tsx`.
- **Gamificação:** XP por lição, prática, revisão e jogos, níveis, meta diária ajustável, sequência de dias com recepção amigável após uma pausa e 12 conquistas ligadas ao aprendizado.
- **Acessibilidade:** acerto, erro e bloqueio sempre têm ícone e texto, além da cor. Dá para desligar os sons, e as animações seguem a preferência do aparelho (ou o ajuste no Perfil).

## Onde editar ou acrescentar lições

| O quê | Arquivo |
|---|---|
| Unidades originais e ordem da trilha | `src/data/units.ts` |
| Seção Fundamentos: Primeiras palavras, Alfabeto e soletrar, Números, Cores, Pronomes, Verbos essenciais, Perguntas básicas, Comidas e bebidas, Roupas, Compras básicas, Família, Sentimentos, Casa, Animais do dia a dia, Partes do corpo, Saúde básica, Opostos, Escola, Profissões, Lugares da cidade, Transporte, Viagem básica, Tempo e clima, Natureza, Hobbies e tempo livre, Esportes, Dias e horas, Rotina do dia, Meses e dias do mês, Artigos e plural, Meu, seu, dele, Descrever pessoas, There is e there are, Preposições de lugar, Tarefas de casa, Restaurante e café, Cozinha e receitas, Dinheiro e preços, Pedir direções, Can e can’t, Cuidados pessoais, Aniversários e festas, Passado simples básico | `src/data/basicUnits.ts` |
| Seção 2 (A1): Prazer em conhecer, Família e casa, Compras | `src/data/a1Units.ts` |
| Seção 3 (A2): Tempo livre, Clima e natureza, Restaurante e cozinha | `src/data/a2Units.ts` |
| Seção 4 (B1): Histórias e lembranças, Opiniões e atualidades, Filmes, música e livros | `src/data/b1Units.ts` |
| Seção 5 (B2): Saúde e bem-estar, Viagens e culturas, Sonhos e escolhas, Resolver problemas | `src/data/b2Units.ts` |
| Unidades extras, três por seção: Pessoas e sentimentos, Horas e datas, Celular e internet (A1); Festas e comemorações, Animais, Casa nova (A2); Esportes e jogos, Aprender e estudar, Amizades e convivência (B1); Dinheiro e consumo, Planeta e cidade, Ciência e tecnologia (B2) | `src/data/moreUnits.ts` |
| Trilha profissional | `src/data/proUnits.ts` |
| Perguntas do diagnóstico | `src/data/diagnostic.ts` |
| Conquistas (textos) | `src/data/achievements.ts` |
| Regras de XP, desbloqueio e sessões | `src/lib/engine.ts` |
| Jogos (regras, penalidades, XP, baralhos) | `src/lib/games.ts` e `src/screens/GameScreen.tsx` |
| Intervalos da revisão | `src/lib/srs.ts` |
| Cores e tipografia | `src/styles.css` (variáveis no topo) |

No topo de `units.ts` há um guia rápido. Em resumo:

- cada exercício precisa de um `id` único;
- nas questões de múltipla escolha, `answer` é o índice da opção correta (as opções são embaralhadas na tela);
- em `write`, `model` é a resposta exibida e `accept` lista as variações aceitas. Pontuação, maiúsculas, espaços e contrações (*I'm* = *I am*) já são tolerados automaticamente;
- `alt` é a variante usada na revisão (outra frase, mesmo ponto de ensino);
- `kind: 'work'` marca uma fase bônus de inglês profissional.

Depois de editar, rode `npm run check`. Os testes conferem se toda lição tem pelo menos 6 exercícios de 5 tipos diferentes, se os ids são únicos e se as respostas-modelo são aceitas.

## O que foi verificado

- `npm run check`: checagem de tipos sem erros e 45 testes automatizados passando. Os testes cobrem o conteúdo (367 unidades em ordem de nível, 339 de Fundamentos e 7 por nível, títulos sem repetição), a tolerância nas respostas abertas, o diagnóstico, o desbloqueio (inclusive a passagem pelos Fundamentos), a retomada após recarregar, a recompensa única por sessão, a sequência, a meta, a revisão espaçada e os jogos (baralhos equilibrados, pares limpos e sem repetição, XP pago uma única vez e com teto, categorias sem palavra repetida, opostos sem ambiguidade).
- Percurso completo no navegador (Chromium, tela de iPhone 13):
  - do onboarding até a primeira fase;
  - erro com explicação;
  - recarregar a página no meio da lição e com o feedback aberto, retomando no mesmo ponto;
  - "Pausar e sair" e depois "Continuar lição";
  - escuta em modo leitura;
  - conclusão da fase;
  - recarregar a tela de conclusão duas vezes sem duplicar o XP;
  - próxima fase desbloqueada;
  - o erro reaparecendo na revisão com outra frase, com o intervalo passando para 1 dia;
  - prática de 3 minutos;
  - ajustes de som e movimento;
  - recepção após uma pausa de 5 dias;
  - instruções em inglês no B1.

  O percurso terminou sem erros no console e sem rolagem horizontal.
- Exercícios de fala testados com microfone simulado (acerto, erro com palavras destacadas, conquista, dica escondida no B1) e sem microfone (autoavaliação e digitação).
- As 1017 fases de Fundamentos, as 12 fases profissionais e as 75 fases novas das seções A1 a B2 foram jogadas no navegador do início ao fim, com todas as respostas-modelo aceitas, sem erros no console e sem rolagem horizontal.
- Os quatro jogos foram jogados no navegador por 60 segundos, com erros de propósito: penalidades, correção com relógio pausado, recorde, XP com teto, itens enviados à revisão e conquista "Raciocínio rápido" funcionando, sem erros no console.

## Limites desta versão

- O progresso fica em um único navegador. Se os dados do site forem limpos, ele se perde.
- Ao criar ou mudar frases, regere as gravações: as frases sem gravação caem na voz do navegador.
- As respostas abertas aceitam apenas variações previamente cadastradas. Uma resposta correta fora da lista é marcada como erro, e a solução é acrescentá-la ao `accept`.

## App no celular (GitHub Pages)

A cada envio para `main`, o workflow `.github/workflows/deploy.yml` roda os testes, gera o build e publica em `https://brunadesa.github.io/pausa/`. Ativação única: **Settings → Pages → Source: GitHub Actions**.

- Instalação: no iPhone, abra o endereço no Safari → Compartilhar → "Adicionar à Tela de Início". No Android, Chrome → menu → "Instalar app".
- `public/manifest.webmanifest` e os ícones PNG fazem o app abrir em tela cheia, com ícone próprio.
- `public/sw.js` guarda o app e as gravações já ouvidas para funcionar sem internet (só fora do claude.ai).
- Fora do claude.ai o progresso fica no aparelho. Para levar o progresso de um lugar para outro: Perfil → "Levar o progresso para outro aparelho" → Copiar código / Colar código (`src/lib/transfer.ts`).
