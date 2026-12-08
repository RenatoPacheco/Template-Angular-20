# Proposal

## Why

Duas coisas se repetem nos filhos de `FormElementBase`:

- O `hostClass` (`form-group mb-3` mais a classe do consumidor) é declarado, igual, em `FormText`, `FormTextarea`, `FormSelect`, `FormSelectMultiple` e `FormDatepicker`; o `FormEditor` tem uma variante equivalente.
- Os templates recompõem o estado de bloqueio à mão: `[disabled]="disabled || readonly || loading"` (select, select múltiplo, datepicker), `[disabled]="disabled || readonly"` (checkbox, radio) e `[readonly]="readonly || loading"` (text, textarea, datepicker, editor). Esses valores já existem como estado derivado na base (`isEditable`, `isActive`) ou deveriam existir.

## What Changes

- Mover o `computed` `hostClass` para `FormElementBase`, no formato do `FormEditor` (sem espaço sobrando quando não há classe), e remover as cópias dos filhos. O `host: { '[class]': 'hostClass()' }` continua em cada componente.
- Adicionar `isViewOnly` (`computed`) em `FormElementBase`: `readonly || loading`, o estado em que o campo mostra o valor mas não aceita edição.
- Nos templates, usar os derivados da base no lugar das expressões manuais:
  - `disabled || readonly || loading` → `!isEditable()`
  - `disabled || readonly` → `!isActive()`
  - `readonly || loading` → `isViewOnly()`
  Os bindings `[disabled]="disabled"` de text, textarea e editor ficam como estão, porque só `disabled` é intencional ali.
- Cobrir `hostClass` e `isViewOnly` no spec da base.

Sem mudança de API pública existente nem de comportamento observável. A única diferença de saída é o `class` do host sem espaço final quando o consumidor não informa classe.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

Nenhuma. É um refactor; a mudança usa `skip_specs: true`.

## Impact

- `src/app/shared/directives/form-element-base.directive.ts` e `form-element-base.directive.spec.ts`
- `src/app/shared/ui/form-text`, `form-textarea`, `form-select`, `form-select-multiple`, `form-datepicker`, `form-editor` (TS e HTML)
- `src/app/shared/ui/form-checkbox` e `form-radio` (HTML)

## Non-goals

- Renomear `showActions`, que expressa a ação e não o estado, e continua nos filhos.
- Mexer em `elementClass`, que varia por componente (`form-control-*` e `ng-select-*`).
- Mudar `error`, `helper`, `onChange`, `onTouched` e as dependências injetadas.
