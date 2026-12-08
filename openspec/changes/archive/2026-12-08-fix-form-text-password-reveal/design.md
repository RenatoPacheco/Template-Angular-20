# Design

## Context

`FormText.typeComputed` decide o `type` do input: `password` quando mascarado; quando revelado, o `type` declarado, com `search` convertido em `text`. Antes de `ac7b2e8`, `password` declarado também era trocado por `text` ao revelar. Motivação: ver proposal.md.

## Goals / Non-Goals

**Goals:**
- Revelar corretamente o valor em campos com `type="password"` e `control-secret`.

**Non-Goals:**
- Mudar o comportamento dos demais tipos ou do botão de ação.

## Decisions

1. **Tratar `password` revelado à parte, mantendo `search`.** `search` já é sempre renderizado como `text` (com ou sem `control-secret`) e isso não muda. `password` só vira `text` quando o modo secreto está revelado; sem `control-secret` o campo continua `password`, como exige a spec.
   Alternativa: um conjunto de tipos que viram `text` ao revelar. Rejeitada: aplicaria `search` apenas quando revelado e mudaria o comportamento atual de `search` sem `control-secret`.

2. **Mudança de spec modificando o requisito inteiro.** O requisito de alternância é reescrito com o novo texto e o cenário "Tipo password revelado", mantendo os cenários existentes.

## Risks / Trade-offs

- [Regressão nos tipos email, url, tel e number] → os specs atuais cobrem email e search; o novo teste cobre password.
