# Integration Architect Prep

App de preparação para o exame **Salesforce Certified MuleSoft Integration Architect**, em React + Vite + TypeScript, que funciona **100% offline**.

- 100 perguntas: as 60 do exame de prática oficial + 40 extra. Perguntas e respostas em inglês, explicações em português.
- **Simulado** de 60 perguntas em 120 minutos (oficial ou misto, com a distribuição por secção do exame real) e resultado por secção.
- **Prática** com explicação imediata, filtros por secção, origem e "só as que errei".
- **Revisão** das erradas e das guardadas, **guia de estudo** por secção e atalhos de teclado (A–E, Enter, ← →).
- As opções são baralhadas em cada tentativa (no PDF original a certa é sempre a primeira).
- Visual colorido com uma cor e uma ilustração por secção do exame; as ilustrações são SVG embutidas no código (sem imagens externas).
- **Tema claro e escuro**: segue o tema do sistema; o botão sol/lua no cabeçalho troca de tema e a escolha fica guardada neste navegador.

## Porque funciona offline

- O banco de perguntas (`src/data/questions.json`) é embutido no bundle: não há pedidos de rede.
- As fontes Poppins e Roboto vêm do `@fontsource` e são empacotadas no build (sem Google Fonts).
- O progresso fica no `localStorage` do navegador. Em **Início → Cópia de segurança** exportas e importas um ficheiro JSON para levar o progresso para outro dispositivo.
- O build normal é uma **PWA** (service worker com cache de tudo): depois de abrir uma vez, abre sem internet e pode ser instalada como app.
- Há também um build num **único ficheiro HTML**, que abre com duplo clique, sem servidor.

## Requisitos

Node.js 20.19+ (ou 22.12+) e npm.

## Comandos

```bash
npm install            # instalar dependências (a única vez que precisas de internet)
npm run dev            # desenvolvimento em http://localhost:5173
npm run build          # PWA em dist/ (servir com: npm run preview)
npm run build:offline  # ficheiro único em dist-offline/index.html (abrir no navegador)
npm run typecheck      # verificar os tipos
```

### Instalar como app (PWA)

1. `npm run build` e `npm run preview` (ou publica a pasta `dist/` em qualquer alojamento estático).
2. Abre o endereço no Chrome ou Edge e escolhe **Instalar app** na barra de endereço.
3. A partir daí abre sem internet.

## Estrutura

```
src/
  App.tsx              estado da app, navegação e regras do simulado/prática
  types.ts             tipos (Question, Progress, Run…)
  data/questions.json  banco de perguntas, secções e guia de estudo
  data/bank.ts         acesso ao banco
  lib/quiz.ts          baralhar, corrigir, contagens por secção, formatação
  lib/storage.ts       localStorage, exportar/importar progresso
  lib/rich.tsx         **negrito**, `código` e listas nas explicações
  lib/theme.ts         tema claro/escuro (segue o sistema ou a escolha guardada)
  lib/toast.ts         avisos curtos (toast('…')) mostrados pelo <Toaster />
  components/          cabeçalho, mostrador, linhas de secção, exhibits, temporizador, diálogo, avisos
  views/               Início, Simulado, Prática, Revisão, Guia, Pergunta, Resultado
```

## Acrescentar ou editar perguntas

Cada pergunta em `src/data/questions.json` tem este formato:

```json
{
  "id": "X41",
  "src": "extra",
  "sec": 6,
  "q": "Question text in English.\n\nSecond paragraph?",
  "opts": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "ans": [1],
  "exp": "Explicação em português. Suporta **negrito**, `código` e listas:\n- ponto um\n- ponto dois"
}
```

- `ans` tem os índices das opções certas (duas para perguntas "Choose two").
- `sec` é a secção do exame (1 a 10); `code` mostra um bloco de código; `ex` liga a um exhibit em `src/components/Exhibit.tsx`.
- Usa um `id` novo: o progresso guardado está ligado aos ids.

## Notas sobre o conteúdo

- As 40 perguntas "Extra" foram escritas para complementar o PDF e não são oficiais: confirma os pormenores na documentação da MuleSoft.
- O gabarito do PDF deixa a Q29 em branco (usou-se `validation:any`). A 4.ª opção da Q4 e a primeira frase da Q7 vêm cortadas no original.
