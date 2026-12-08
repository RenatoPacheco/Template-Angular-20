# Design

## Context

`FormElementBase` já expõe `isActive` (`!readonly && !disabled`). Os filhos somam `&& !loading` onde precisam esconder ações de limpar ou ignorar comandos durante o carregamento. Os templates de `FormText` e `FormTextarea` usam `showActions`, e o de `FormSelectMultiple` usa a condição inline. Motivação: ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Uma definição única do estado "editável" na base.
- Comportamento observável idêntico.

**Non-Goals:**
- Unificar os bindings `readonly` e `disabled` dos templates (ver proposal.md).

## Decisions

1. **`isEditable` como `computed` público**, ao lado de `isActive`. Segue o padrão de derivados da base (`isValid`, `isActive`, `hasValue`) e é usável nos templates. Lê `isActive()` e `_loading()`, então reage a `readonly`, `disabled` e `loading`.
   Alternativa: sobrescrever `isActive` para incluir `loading`. Rejeitada: `FormDatepicker` e `FormEditor` usam `isActive()` em contextos sem relação com `loading` (atalho de teclado, modo de edição), e mudar sua semântica alteraria o comportamento.

2. **Nome `isEditable`.** Descreve a intenção ("pode ser editado agora") e não colide com `isActive`.

3. **Remoção dos construtores vazios.** `constructor() { super(); }` é o comportamento implícito do TypeScript. Remover apenas onde o corpo é só `super()`; verificar o `FormDatepicker` e o `FormEditor` antes, porque construtores com lógica permanecem.

## Risks / Trade-offs

- [Confundir `isActive` com `isEditable`] → o nome e os testes deixam a diferença explícita: `isEditable = isActive && !loading`.
- [Remover um construtor que tinha lógica] → conferir o corpo de cada um antes de remover; o `ng build` e os specs cobrem a regressão.
