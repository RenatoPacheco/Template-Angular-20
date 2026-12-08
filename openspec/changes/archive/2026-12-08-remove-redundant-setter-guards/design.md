# Design

## Context

Os setters seguem o padrão `signal` privado + `@Input` setter/getter. Em 72 deles o corpo é apenas `this._x.set(value)` dentro de `if (value !== atual)`. O `set()` do signal usa `Object.is` e não notifica dependentes quando o valor é igual; o Angular, por sua vez, só chama o setter quando o binding muda. Nenhum signal do projeto usa `equal` customizado.

## Goals / Non-Goals

**Goals:**
- Um critério único e verificável para decidir se uma guarda sai ou fica.

**Non-Goals:**
- Migrar para `input()`.
- Introduzir comparação profunda ou `equal` customizado para arrays/objetos (`sources`, `playbackRates`, `minDate`, `maxDate`).

## Decisions

- **Critério:** remove-se a guarda quando o corpo do `if` é só um `.set()`. Mantém-se quando há efeito colateral (`emit`, `resetInternal`, nova assinatura, `update` de versão).
  - Alternativa: remover todas. Rejeitada, pois `data`/`params`/`searching` passariam a emitir outputs sem mudança e `mode` resetaria o datepicker sem necessidade.
- **`button-dropdown.action`:** fica `this._action.set(value || null)`, eliminando a inconsistência entre o que é comparado e o que é gravado.
- **Normalizações preservadas:** `form-datepicker.mode` continua normalizando para `'range' | 'single'` antes de comparar.
- **`standardize-video-inputs`:** a exigência de guarda é removida do proposal e da tarefa 1.3, para não haver duas changes contraditórias.

## Risks / Trade-offs

- [Remover uma guarda com efeito colateral por engano] → Seguir a lista fechada das 5 guardas mantidas e conferir o corpo de cada setter antes de editar.
- [Atribuição programática repetida de `NaN` ou `+0/-0`] → Sem impacto prático: o `set()` já aplica `Object.is`.
- [Conflito de merge com `migrate-form-select-to-ng-select`] → A change toca `form-select.ts`; aplicar depois dela ou resolver o conflito em `form-select.ts`.
