# Tasks

## 1. Base

- [x] 1.1 Adicionar `hostClass` e `isViewOnly` em `form-element-base.directive.ts` e cobrir ambos em `form-element-base.directive.spec.ts` (com e sem classe, e com `readonly`, `loading` e `disabled`); verificar que `ng test` passa.

## 2. hostClass nos filhos

- [x] 2.1 Remover o `hostClass` local de `FormText`, `FormTextarea`, `FormSelect`, `FormSelectMultiple`, `FormDatepicker` e `FormEditor`, mantendo o `host` de cada um; verificar que `ng build` compila e que os specs de cada componente passam.

## 3. Estado de bloqueio nos templates

- [x] 3.1 Em `form-select`, `form-select-multiple` e `form-datepicker`, trocar `disabled || readonly || loading` por `!isEditable()` e `readonly || loading` por `isViewOnly()`; verificar que os specs passam e que o campo bloqueia em loading.
- [x] 3.2 Em `form-text`, `form-textarea` e `form-editor`, trocar `readonly || loading` por `isViewOnly()`, mantendo `[disabled]="disabled"`; verificar que os specs de `readonly`, `disabled` e `loading` passam.
- [x] 3.3 Em `form-checkbox` e `form-radio`, trocar `disabled || readonly` por `!isActive()`; verificar que os specs passam.
- [x] 3.4 Buscar `|| loading` e `|| readonly` em `shared/ui/**/*.html` e confirmar que não restou nenhuma expressão manual; rodar `ng test` e `ng build` completos sem regressão.
