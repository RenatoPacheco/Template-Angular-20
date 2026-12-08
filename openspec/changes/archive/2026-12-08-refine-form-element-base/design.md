# Design

## Context

`FormElementBase<T>` é o `ControlValueAccessor` comum dos controles de `shared/ui`; `FormCheckBase` o estende para checkbox e radio. O contrato `form-element-contract` já exige `formControl` ou `formControlName` (a injeção de `NgControl` com `self: true` não é opcional), então `control` nunca é nulo em uso válido. Os specs dos componentes (`form-text`, `form-textarea`, `form-checkbox`, `form-radio`, `form-datepicker`, `form-editor`) validam o contrato por meio de hosts reativos e servem de rede de segurança. Não há spec da base.

Motivação e escopo: ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Manter o comportamento observável idêntico, só removendo redundâncias e duplicações.
- Deixar a base coberta por testes próprios antes de qualquer mudança maior.

**Non-Goals:**
- Migrar para `input()` (ver Non-goals da proposta).
- Alterar a API pública ou protegida usada pelos filhos.

## Decisions

1. **`statusUpdate` com atribuição direta.** `signal.set` já ignora valores iguais, então os `if` com getters são ruído. Mantém-se o guard `if (this.control)`.
   Alternativa: `effect` observando o control. Rejeitada: o control não é signal, e `control.events` já cobre a mudança.

2. **`_disabled` como única fonte de `disabled`.** `isDisabled` passa a ler `_disabled`, alimentado por `setDisabledState` e por `statusUpdate` (que cobre a primeira renderização). `isDisabled` e `isActive` ficam consistentes.
   Alternativa: derivar tudo de `_status`. Rejeitada: `setDisabledState` pode ser chamado antes de `statusUpdate`, e `readonly` não vem do status.

3. **`showError` reaproveita `isErrorVisible`.** `isErrorVisible(control, enabledError)` lê o control direto, que não é reativo. Por isso `showError` continua um `computed` sobre os signals locais; a regra (inválido, tocado, alterado, habilitado) é extraída para uma função pura de booleanos em `form-error.utils.ts`, usada tanto por `isErrorVisible` quanto por `showError`.
   Alternativa: chamar `isErrorVisible(this.control, ...)` dentro do computed. Rejeitada: o computed não reagiria às mudanças do control.

4. **`FormCheckBase.emitToggle` usa `emitBlur()`.** Ponto único para marcar `touched`.

5. **`isEmpty` trata `Date` como valor.** Checagem `value instanceof Date` antes de `typeof value === 'object'`.

6. **`emitError`:** apenas `const` no lugar de `var`; a regra de não criar toast sem erros permanece (`form-error-toast`).

7. **Testes da base.** Um spec com um host mínimo (componente de teste que estende `FormElementBase<string>`) cobre: estado inicial derivado, `disabled` único, `showError`, `isEmpty` com `Date`, `clear` e `commitValue`.

## Risks / Trade-offs

- [`isDisabled` deixa de refletir `_status`] → `statusUpdate` e `setDisabledState` já atualizam `_disabled`; os specs de `disabled` dos componentes validam.
- [Mudar a função de `form-error.utils.ts` afeta o `Label`] → manter a assinatura atual de `isErrorVisible` e cobrir com o spec existente da utilidade.
- [Atribuição direta em `statusUpdate` dispara computeds a mais] → `signal.set` ignora valores iguais, então o custo é nulo.
