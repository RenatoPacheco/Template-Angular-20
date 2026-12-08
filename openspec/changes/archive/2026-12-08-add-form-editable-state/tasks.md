# Tasks

## 1. Estado editável na base

- [x] 1.1 Adicionar o `computed` `isEditable` (`isActive() && !loading`) em `form-element-base.directive.ts`; verificar que o código compila com `ng build`.
- [x] 1.2 Cobrir `isEditable` em `form-element-base.directive.spec.ts` (muda com `readonly`, `disabled` e `loading`); verificar que `ng test` passa.

## 2. Uso nos filhos

- [x] 2.1 Trocar `isActive() && !loading` por `isEditable()` em `FormText.showActions` e `FormTextarea.showActions`; verificar que os specs de loading de `form-text` e `form-textarea` passam.
- [x] 2.2 Trocar a condição em `FormEditor.emitEditorChange` e no template de `FormSelectMultiple`; verificar que `form-editor.spec.ts` passa e que o botão de remover item some em loading no select múltiplo.

## 3. Construtores vazios

- [x] 3.1 Remover os construtores que só chamam `super()` em `FormCheckBase`, `FormCheckBox`, `FormRadio`, `FormText`, `FormTextarea`, `FormSelect`, `FormSelectMultiple`, `FormEditor` e `FormDatepicker`, preservando qualquer construtor com lógica; verificar com `ng build` e `ng test` completos sem regressão.
