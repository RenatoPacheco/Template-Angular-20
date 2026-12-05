# Proposal

## Why

Todos os temas e ações do `Button` produzem apenas o estilo outline (`btn-outline-*`). Falta uma forma de obter o estilo sólido do Bootstrap (por exemplo `btn-secondary`) sem recorrer a classes manuais.

## What Changes

- Adicionar o input booleano `solid` (padrão `false`) ao `Button`, com `transformBoolean`.
- Com `solid` ativo, trocar o prefixo `btn-outline-` por `btn-` na classe resolvida de `theme` e de `action`.
- Manter `link` e `transparent` inalterados, pois não têm versão sólida.
- Atualizar `button.md`.

## Capabilities

### New Capabilities

### Modified Capabilities
- `ui-button`: novo requisito de estilo sólido via `solid`.

## Impact

- Código: `src/app/shared/ui/button/button.ts` e `button.md`.
- API de template: input novo e opcional; usos atuais não mudam.
- Sem novas dependências.
