# Design

## Context

Ver proposal.md - Why. As tabelas `THEMES` e `ACTIONS` em `button.ts` mapeiam para classes `btn btn-outline-*`, exceto `link` (`btn btn-link`) e `transparent` (`btn btn-transparent`). O `hostClass` é um `computed` que resolve tema, tamanho, classe do consumidor e `dropdown-item`.

## Goals / Non-Goals

**Goals:**
- Oferecer o estilo sólido com um único input, sem duplicar tabelas.

**Non-Goals:**
- Novas variantes (por exemplo `ghost`) ou novos temas.

## Decisions

1. **Input `solid` booleano.** `input(false, { transform: transformBoolean })`, igual a `disabled` e `loading`. Alternativas descartadas: `outline` booleano com padrão `true` (exige `[outline]="false"` para o caso comum) e `variant` (abre escopo e se confunde com `InputVariant`).

2. **Derivação por substituição de prefixo.** No `hostClass`, depois de resolver a classe do tema ou da ação, quando `solid` está ativo aplica-se `replace('btn-outline-', 'btn-')`. Como `btn-link` e `btn-transparent` não contêm `btn-outline-`, ficam inalterados sem tratamento especial. Alternativa descartada: tabelas sólidas paralelas, que dobrariam o código.

3. **Cores sem versão sólida.** `light` e `dark` têm versão sólida no Bootstrap 5 (`btn-light`, `btn-dark`), então a regra vale para todos os temas restantes.

## Risks / Trade-offs

- [Dependência do prefixo `btn-outline-` nas tabelas] → Se uma entrada futura usar outro prefixo, `solid` não a afeta; manter a convenção e cobrir no `button.md`.
