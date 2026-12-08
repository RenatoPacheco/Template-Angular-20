# Tasks

## 1. Regra de erro compartilhada

- [x] 1.1 Extrair em `src/app/shared/utils/form-error.utils.ts` uma função pura sobre booleanos (inválido, tocado, alterado, habilitado) e fazer `isErrorVisible` usá-la; verificar que `form-error.utils.spec.ts` continua passando.
- [x] 1.2 Fazer `showError` em `form-element-base.directive.ts` usar essa função sobre os signals locais; verificar que os specs de `form-text` e `form-textarea` sobre exibição de erro passam.

## 2. Estado derivado do control

- [x] 2.1 Simplificar `statusUpdate()` para atribuir direto a `_status`, `_pristine`, `_touched` e `_disabled`; verificar com `ng test` que os specs de estado inicial inválido e de `control.disable()` passam.
- [x] 2.2 Fazer `isDisabled` derivar de `_disabled` e remover a dupla fonte; verificar que os specs de `disabled` de `form-text`, `form-textarea` e `form-datepicker` passam.

## 3. Ajustes pontuais

- [x] 3.1 Trocar `this.onTouched()` por `this.emitBlur()` em `FormCheckBase.emitToggle`; verificar que `form-checkbox.spec.ts` e `form-radio.spec.ts` passam.
- [x] 3.2 Em `isEmpty`, tratar `Date` como valor não vazio; verificar no spec da base (grupo 4).
- [x] 3.3 Em `emitError`, trocar `var` por `const`; verificar que o toast não é criado sem erros.
- [x] 3.4 Ajustar formatação da base e de `FormCheckBase`: remover `;` sobrando, declarar `destroyRef` e `ngControl` antes do construtor, padronizar aspas e `readonly` em `_loading`; verificar com `ng build` sem erros.

## 4. Testes da base

- [x] 4.1 Criar `src/app/shared/directives/form-element-base.directive.spec.ts` com um host mínimo que estende `FormElementBase<string>` e cobre estado inicial, `disabled` único, `showError`, `isEmpty` com `Date`, `clear` e `commitValue`; verificar que `ng test` passa.

## 5. Verificação final

- [x] 5.1 Rodar `ng test` completo e `ng build`; verificar que não há regressão nos specs de `shared/ui` nem erro de build.
