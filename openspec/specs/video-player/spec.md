# video-player Specification

## Purpose

TBD - created by archiving change custom-video-controls-layout. Update Purpose after archive.

## Requirements

### Requirement: Control bar em duas linhas

O sistema SHALL renderizar a control bar do `app-video` em duas linhas: a primeira linha contem apenas a barra de progresso ocupando toda a largura; a segunda linha contem os demais controles.

#### Scenario: Barra de progresso isolada

- **WHEN** o player exibe a control bar
- **THEN** a barra de progresso ocupa 100% da largura na linha superior e responde a clique/arrasto para buscar (seek).

#### Scenario: Segunda linha com controles

- **WHEN** o player exibe a control bar
- **THEN** todos os controles exceto o progresso estao na linha inferior, visiveis e operaveis.

### Requirement: Grupo esquerdo da segunda linha

O sistema SHALL posicionar no grupo esquerdo da segunda linha, nesta ordem: controle de play/pause, controle de volume e indicacao de tempo no formato `tempo total / tempo atual`.

#### Scenario: Composicao do grupo esquerdo

- **WHEN** o player exibe a control bar
- **THEN** a esquerda estao play/pause, volume e o tempo `total / atual` (ex.: `45:00 / 09:41`), e o tempo atual atualiza durante a reproducao.

#### Scenario: Unidades sempre com 2 digitos

- **WHEN** qualquer tempo e exibido (atual, total ou tooltip de busca)
- **THEN** minutos e segundos tem sempre 2 digitos (ex.: `04:03`, nunca `4:3` ou `1:21`).

#### Scenario: Video com mais de uma hora

- **WHEN** a duracao total e igual ou superior a 1 hora
- **THEN** o tempo e exibido no formato `HH:MM:SS` com horas tambem em 2 digitos (ex.: `01:45:01`, nunca `1:8:22`).

### Requirement: Grupo direito da segunda linha

O sistema SHALL posicionar no grupo direito da segunda linha os demais controles disponiveis (taxa de reproducao, fullscreen e picture-in-picture quando suportados), alinhados a direita.

#### Scenario: Composicao do grupo direito

- **WHEN** o player exibe a control bar
- **THEN** a direita estao os controles secundarios, e nenhum controle essencial (play, volume, tempo, progresso) aparece nesse grupo.

### Requirement: Comportamento responsivo do layout

O sistema SHALL manter as duas linhas e os dois grupos em qualquer largura do player, sem sobreposicao de controles e sem regressao da reproducao.

#### Scenario: Player estreito

- **WHEN** o player e renderizado em largura pequena (ex.: 320px)
- **THEN** as duas linhas e os grupos permanecem sem sobreposicao (controles secundarios podem colapsar conforme a skin, mas play, progresso e tempo seguem usaveis).

### Requirement: Uso como elemento proprio

O sistema SHALL oferecer o player como o elemento `app-video`, que encapsula internamente o `<video>` gerenciado pelo video.js.

#### Scenario: Renderizacao basica

- **WHEN** o consumidor declara `<app-video src="https://exemplo.com/a.mp4">`
- **THEN** o sistema renderiza um player video.js funcional com a fonte informada e controles visiveis por padrao.

#### Scenario: Seletor antigo nao suportado

- **WHEN** o consumidor tenta usar `<video app-video>`
- **THEN** o sistema nao reconhece mais esse seletor (breaking change documentada com migracao para `<app-video>`).

### Requirement: Fonte unica obrigatoria ou lista de fontes

O sistema SHALL exigir `src` quando `sources` nao for informado, e SHALL aceitar `sources` como lista ordenada de alternativas com tipo MIME.

#### Scenario: Fonte unica

- **WHEN** apenas `src` e informado
- **THEN** o player carrega essa fonte com o tipo MIME inferido da extensao (mp4, webm, m3u8).

#### Scenario: Multiplas fontes

- **WHEN** `sources` e informado com duas ou mais entradas
- **THEN** o player recebe as fontes na ordem dada e seleciona a primeira reproduzivel.

#### Scenario: Nenhuma fonte

- **WHEN** nem `src` nem `sources` sao informados
- **THEN** o sistema emite `error` e exibe estado de erro em vez de player vazio.

### Requirement: Atributos nativos do video como inputs

O sistema SHALL expor `autoplay`, `controls`, `loop`, `muted`, `preload` e `poster` como inputs com semantica booleana Angular (atributo presente sem valor equivale a `true`).

#### Scenario: Defaults

- **WHEN** nenhum desses inputs e informado
- **THEN** o player usa `controls=true`, `autoplay=false`, `loop=false`, `muted=false`, `preload=metadata`, sem poster.

#### Scenario: Atributo booleano estatico

- **WHEN** o consumidor escreve `<app-video muted loop src="...">`
- **THEN** o player inicia com som desligado e repeticao ativada.

### Requirement: Taxas de reproducao

O sistema SHALL expor `playbackRate` (taxa atual) e `playbackRates` (opcoes do menu), normalizando valores invalidos para `1` / `[1]` sem quebrar.

#### Scenario: Taxa valida

- **WHEN** `playbackRate` e `1.5` e `playbackRates` contem `1.5`
- **THEN** o player reproduz a `1.5x` e o menu lista as opcoes ordenadas sem duplicadas.

#### Scenario: Taxa invalida

- **WHEN** `playbackRate` e `0`, negativo, `NaN` ou ausente de `playbackRates`
- **THEN** o player cai para `1x` (ou primeira opcao valida se `1` nao existir) e continua funcional.

#### Scenario: Lista invalida

- **WHEN** `playbackRates` e vazia ou so com valores invalidos
- **THEN** o menu oferece apenas `[1]`.

### Requirement: Atualizacao reativa live vs init-only

O sistema SHALL atualizar ao vivo `src`/`sources`, `controls`, `autoplay`, `loop`, `muted` e `playbackRate` sem recriar o player, e SHALL tratar `playbackRates`, `fluid` e `aspectRatio` como init-only documentadas.

#### Scenario: Troca de fonte ao vivo

- **WHEN** `src` muda apos o player pronto
- **THEN** o player troca a fonte uma unica vez, sem duplo carregamento, mantendo a taxa atual.

#### Scenario: Opcao init-only alterada

- **WHEN** `playbackRates` muda apos o init
- **THEN** o comportamento documentado e que o menu so reflete na proxima criacao (ou recriacao explicita), sem estado inconsistente.

### Requirement: Eventos observaveis

O sistema SHALL emitir `ready` quando o player estiver pronto, `error` em falha de carga/stream, e eventos de reproducao (`play`, `pause`, `ended`).

#### Scenario: Stream com erro

- **WHEN** a fonte retorna 404 ou formato nao suportado
- **THEN** o sistema emite `error` com detalhe e mantem o componente montado (sem throw nao tratado).

#### Scenario: Ciclo de reproducao

- **WHEN** o usuario da play, pausa e o video termina
- **THEN** o sistema emite `play`, `pause` e `ended` respectivamente.

### Requirement: Dimensoes configuraveis

O sistema SHALL expor `width` e `height` (pixels) como inputs opcionais; quando ausentes, o dimensionamento segue `fluid`.

#### Scenario: Tamanho fixo

- **WHEN** `fluid` e `false` e `width`/`height` sao `640`/`360`
- **THEN** o player renderiza com 640x360 px.

#### Scenario: Atualizacao ao vivo

- **WHEN** `width` ou `height` mudam apos o player pronto
- **THEN** o player redimensiona sem recriar e sem recarregar a fonte.

#### Scenario: Ausentes ou invalidos

- **WHEN** `width`/`height` nao sao informados ou sao `0`, negativos ou nao numericos
- **THEN** o sistema ignora esses valores e o dimensionamento segue `fluid`, sem erro.

### Requirement: Acessibilidade e layout

O sistema SHALL renderizar com a classe `video-js` (sem a legada `vjs-default-skin`), manter comportamento `fluid`/responsivo configuravel e nao quebrar sem CSS global.

#### Scenario: Sem CSS global

- **WHEN** o CSS do video.js nao foi carregado
- **THEN** o video continua reproduzivel (apenas sem skin), sem erro de JS.

### Requirement: Interface do player em pt-BR

O sistema SHALL apresentar os controles, menus e textos de acessibilidade do player em portugues do Brasil.

#### Scenario: Controles e menus localizados

- **WHEN** o player e inicializado
- **THEN** botoes, menus de audio/legenda/qualidade, velocidade e mensagens acessiveis usam rotulos em pt-BR, incluindo a opcao `Automático`.

### Requirement: Menu de legendas sem ajustes visuais

O sistema SHALL permitir selecionar ou desativar faixas de legenda sem exibir o item de configuracao visual de legendas do Video.js.

#### Scenario: Menu de legendas

- **WHEN** o usuario abre o menu de legendas
- **THEN** ve as faixas disponiveis e a opcao para desligar legendas, mas nao ve `Subtitle Settings`/`Configurações de legendas`.

### Requirement: Faixas alternativas de audio e legenda HLS

O sistema SHALL expor as faixas alternativas de audio e legenda declaradas pelo manifest HLS nos controles nativos do player, preservando idiomas, rotulos e selecoes default informadas pelo manifest.

#### Scenario: Selecao de audio alternativo

- **WHEN** o manifest HLS declara varias faixas de audio
- **THEN** o controle de audio lista os rotulos/idiomas do manifest e permite trocar a faixa sem reiniciar o video.

#### Scenario: Selecao de legenda alternativa

- **WHEN** o manifest HLS declara varias faixas de legenda
- **THEN** o controle de legendas lista os rotulos/idiomas do manifest, respeita a legenda default e permite selecionar outra faixa ou desligar legendas.

#### Scenario: Manifesto sem faixas alternativas

- **WHEN** o manifest HLS nao declara faixas alternativas
- **THEN** os controles de audio/legenda ficam ocultos ou desabilitados e a reproducao principal continua normal.

### Requirement: Qualidade fixa por rotulo

O sistema SHALL aceitar `quality` como `'auto'` (default, adaptativo do HLS) ou rotulo de nivel (ex.: `'1080p'`, `'720p'`), fixando o nivel do stream HLS sem recarregar a pagina.

#### Scenario: Fixa em 720p

- **WHEN** `quality` e `'720p'` e o manifest oferece esse nivel
- **THEN** o player reproduz o nivel 720p e mantem a posicao atual de reproducao.

#### Scenario: Rotulo inexistente

- **WHEN** `quality` informa rotulo que o manifest nao oferece
- **THEN** o sistema cai para `'auto'` e segue reproduzindo, sem erro fatal.

#### Scenario: Fonte nao-HLS

- **WHEN** a fonte e MP4 progressivo (sem manifest de niveis)
- **THEN** o seletor de qualidade nao aparece e `quality` e ignorado, sem erro.

### Requirement: Menu seletor de qualidade

O sistema SHALL exibir no grupo direito da control bar um menu com `Auto` + niveis do manifest (rotulados por resolucao, ex.: `1080p`, ou `Alta/Media/Baixa` como fallback), refletindo a selecao atual inclusive quando alterada via input.

#### Scenario: Troca pelo menu

- **WHEN** o usuario escolhe `480p` no menu
- **THEN** o nivel fixa em 480p, o menu indica `480p` como atual e a reproducao continua.

#### Scenario: Volta para automatico

- **WHEN** o usuario escolhe `Auto` apos fixar um nivel
- **THEN** o adaptativo do HLS retoma e o menu indica `Auto`.

### Requirement: Diagnostico de interacoes no showcase

O showcase SHALL escrever no console um registro quando o usuario alterar volume, qualidade, faixa de audio, legenda, texto de legenda ou velocidade de reproducao no player HLS de demonstracao. A mudanca de idioma/estado da legenda e a atualizacao do texto devem ser eventos separados.

#### Scenario: Idioma de legenda trocado ou legenda desativada

- **WHEN** o usuario seleciona outra faixa de legenda ou desativa as legendas
- **THEN** `subtitleChange` emite `{ label, language }` para a faixa selecionada ou `null` quando desativada, e o showcase registra essa mudanca no console.

#### Scenario: Texto da legenda atualizado

- **WHEN** as cues ativas da faixa selecionada mudam
- **THEN** `subtitleTextChange` emite o texto ativo (cues simultaneas unidas por newline) ou string vazia para limpar, e o showcase registra o texto no console.

#### Scenario: Outro controle alterado

- **WHEN** o usuario altera volume, qualidade, faixa de audio ou velocidade
- **THEN** o console registra o tipo de controle e seu novo valor ou faixa selecionada.

### Requirement: Estado consolidado do player

O sistema SHALL emitir `stateChange` com um valor do tipo `VideoState` quando o player entrar nos estados `ready`, `playing`, `paused`, `ended` ou `error`, mantendo os outputs especificos `ready`, `ended` e `error`.

#### Scenario: Player pronto e transicoes de reproducao

- **WHEN** o player fica pronto, inicia a reproducao, pausa ou termina
- **THEN** `stateChange` emite, respectivamente, `ready`, `playing`, `paused` ou `ended`.

#### Scenario: Falha de reproducao

- **WHEN** o player emite erro
- **THEN** os outputs `error` e `stateChange` sao emitidos, com `stateChange` igual a `error`.

### Requirement: Comandos publicos de reproducao

O sistema SHALL expor metodos `play()` e `pause()` que executam as respectivas acoes no player; esses nomes SHALL NOT ser outputs de evento.

#### Scenario: Comando play

- **WHEN** o consumidor chama `play()` com o player inicializado
- **THEN** a reproducao e solicitada e `stateChange` emite `playing` quando o player inicia.

#### Scenario: Comando pause

- **WHEN** o consumidor chama `pause()` com o player inicializado
- **THEN** a reproducao e pausada e `stateChange` emite `paused` quando o player pausa.

### Requirement: Eventos direcionais de busca

O sistema SHALL emitir `skipped` quando uma busca termina em uma posicao posterior a anterior e `rewound` quando termina em uma posicao anterior; cada evento SHALL incluir `previousTime` e `currentTime` em segundos.

#### Scenario: Busca para frente

- **WHEN** o usuario avanca a barra de progresso e o seek termina
- **THEN** `skipped` emite os tempos anterior e novo, sem emitir `rewound`.

#### Scenario: Busca para tras

- **WHEN** o usuario retorna a barra de progresso e o seek termina
- **THEN** `rewound` emite os tempos anterior e novo, sem emitir `skipped`.
