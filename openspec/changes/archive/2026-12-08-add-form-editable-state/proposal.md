# Proposal

## Why

A regra "o campo aceita interação" (`isActive() && !loading`) está repetida em `FormText`, `FormTextarea`, `FormEditor` e `FormSelectMultiple`. Cada filho a recompõe por conta própria, e uma mudança na regra exige tocar em todos. Além disso, os filhos têm `constructor() { super(); }` sem efeito.

## What Changes

- Adicionar `isEditable` (`computed`) em `FormElementBase`: `isActive() && !loading`.
- Usar `isEditable()` no lugar de `isActive() && !loading` em `FormText.showActions`, `FormTextarea.showActions`, `FormEditor.emitEditorChange` e no template de `FormSelectMultiple`.
- Remover os construtores vazios (`super()` apenas) de `FormCheckBase`, `FormCheckBox`, `FormRadio`, `FormText`, `FormTextarea`, `FormSelect`, `FormSelectMultiple`, `FormEditor` e `FormDatepicker`.
- Cobrir `isEditable` no spec da base.

Sem mudança de API pública existente nem de comportamento observável.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

Nenhuma. É um refactor sem mudança de requisitos; a mudança usa `skip_specs: true`.

## Impact

- `src/app/shared/directives/form-element-base.directive.ts` e `form-element-base.directive.spec.ts`
- `src/app/shared/directives/form-check-base.directive.ts`
- `src/app/shared/ui/form-text`, `form-textarea`, `form-select`, `form-select-multiple`, `form-editor`, `form-datepicker`, `form-checkbox`, `form-radio`

## Non-goals

- Os bindings `[readonly]="readonly || loading"` e `[disabled]="disabled || readonly || loading"` dos templates, que têm semânticas diferentes de `isEditable` (distinguem `disabled` de `readonly`). Ficam como estão.
- Migrar para `input()`, que contraria a convenção do `AGENTS.md`.
- Os construtores com lógica (`FormDatepicker`, se tiver corpo além de `super()`) não são alterados.
