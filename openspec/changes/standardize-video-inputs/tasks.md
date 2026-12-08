# Tasks

## 1. Padronizacao dos inputs

- [x] 1.1 Converter `quality`, `autoplay`, `controls`, `loop`, `muted`, `preload`, `poster`, `playbackRate`, `playbackRates`, `fluid`, `width` e `height` para signal privado com `@Input` setter/getter no padrao de `src`/`sources`, verificando que cada nome publico e default permaneceu igual
- [x] 1.2 Preservar transforms (`transformBoolean`, `transformNumber` e `transformOptionalNumber`), tipos e nullability nos setters, e verificar atributo estatico e property binding no showcase
- [x] 1.3 Nos 14 setters, atribuir direto com `.set()` (sem guarda `if (value !== atual)`, pois o signal ja ignora valores iguais); verificar que nenhum setter do `Video` mantem a guarda
- [x] 1.4 Atualizar leituras internas para getters (sem `()`) e manter os efeitos lendo signals dos getters, verificando que mudancas de input continuam sincronizando o player em runtime

## 2. Verificacao

- [x] 2.1 Rodar `npx tsc --noEmit -p tsconfig.app.json` e `npx ng build --configuration development`, verificando compilacao sem erros
- [ ] 2.2 Conferir no showcase que `src`, `sources`, inputs booleanos, numericos, dimensoes e qualidade continuam aceitos, sem alteracao observavel de comportamento
