# Design

## Context

`FormElementBase` expõe `isActive` (`!readonly && !disabled`) e `isEditable` (`isActive && !loading`). Os componentes de `shared/ui` declaram `host: { '[class]': 'hostClass()' }` e implementam o `computed` localmente. `FormCheckBase` (checkbox e radio) usa `class: 'form-check'` estático no host e não consome `hostClass`. Motivação: ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Uma definição de `hostClass` e do estado de bloqueio na base.
- Templates que leem estado derivado, não expressões repetidas.

**Non-Goals:**
- Mover o binding `host` para a base. Seria herdado por checkbox e radio, que têm classe de host própria.

## Decisions

1. **`hostClass` na base, binding no filho.** A base declara o `computed` (`['form-group mb-3', class].filter(Boolean).join(' ')`); cada componente mantém seu `host`. Checkbox e radio herdam o `computed` sem usá-lo, o que é inofensivo.
   Alternativa: declarar o `host` no `@Directive()` da base. Rejeitada: o binding seria herdado e conflitaria com o `class` de checkbox e radio.

2. **Formato do `FormEditor`.** É o único que evita o espaço final quando não há classe; passa a valer para todos. O `FormEditor` perde o override.

3. **`!isEditable()` em vez de `disabled || readonly || loading`.** São equivalentes (`isEditable = !readonly && !disabled && !loading`), então não é preciso um novo derivado. O mesmo vale para `!isActive()` e `disabled || readonly`.

4. **`isViewOnly` novo para `readonly || loading`.** Esse estado não equivale a nenhum derivado existente, porque exclui `disabled`; é o valor passado a `[readonly]` e `[readOnly]` do CKEditor. O nome descreve "mostra, mas não edita".
   Alternativa: `!isEditable()` também em `[readonly]`. Rejeitada: marcaria `readonly` em campos desabilitados, mudando o DOM.

## Risks / Trade-offs

- [`readonly` passa a ser aplicado a campos desabilitados se alguém trocar `isViewOnly` por `!isEditable()`] → os testes de `form-text` e `form-textarea` cobrem `disabled` e `readonly` separados.
- [Diferença de espaço no `class` do host] → nenhum spec depende dele (conferido por busca em `*.spec.ts`).
- [Esquecer um template] → buscar por `|| loading` e `|| readonly` ao final e conferir que não restou nenhum.
