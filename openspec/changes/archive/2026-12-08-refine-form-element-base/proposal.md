# Proposal

## Why

`FormElementBase` (`src/app/shared/directives/form-element-base.directive.ts`) é a base de todos os controles de `shared/ui`. A revisão dela, comparada com `FormCheckBase` e os componentes filhos, mostrou duplicação de regras, duas fontes de verdade para `disabled`, comparações redundantes e pequenas inconsistências de estilo. Os guards `if (value !== x)` dos setters já foram removidos; faltam os demais pontos, para a base ficar coerente antes de novos controles dependerem dela.

## What Changes

- Simplificar `statusUpdate()`: atribuir direto aos signals `_status`, `_pristine`, `_touched` e `_disabled`, sem comparar via getters.
- Unificar a fonte de `disabled`: `isDisabled` passa a derivar de `_disabled` (alimentado por `setDisabledState` e `statusUpdate`), igual a `isActive`, em vez de `_status`.
- Reaproveitar a regra de `isErrorVisible` (`shared/utils/form-error.utils.ts`) em `showError`, evitando a regra duplicada com o `Label`.
- Padronizar o toque do campo: `FormCheckBase.emitToggle` passa a usar `emitBlur()` em vez de `onTouched()` direto.
- Limpar `emitError`: trocar `var` por `const`, mantendo a regra de não criar toast vazio.
- Corrigir `isEmpty` para não tratar `Date` como vazio.
- Ajustar formatação: remover `;` sobrando, declarar campos `inject()` antes do construtor, padronizar aspas e `readonly`.
- Adicionar testes unitários da base (hoje coberta só indiretamente pelos specs dos componentes).

Sem mudança de API pública nem de comportamento observável dos componentes.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

Nenhuma. É um refactor; o contrato `form-element-contract` e `form-error-toast` continua válido sem alteração. Por isso a mudança usa `skip_specs: true`.

## Impact

- `src/app/shared/directives/form-element-base.directive.ts`
- `src/app/shared/directives/form-check-base.directive.ts`
- Novo spec da base em `src/app/shared/directives/`
- Componentes que herdam da base (`form-text`, `form-textarea`, `form-select`, `form-select-multiple`, `form-editor`, `form-datepicker`, `form-checkbox`, `form-radio`) só precisam continuar passando nos testes existentes.

## Non-goals

- Migrar os `@Input` para `input()`. Muda a API interna (`this.size` vira `this.size()`) em todos os filhos e será avaliado em outra mudança.
- Tratar `NgControl` sem controle (`ngModel`). O contrato já exige `formControl` ou `formControlName`; o `ngModel` aparece só internamente com `standalone: true`.
- Mudar a política de toast em `emitError` ou remover a dependência de `ToastService` e `ValidatorService`.
