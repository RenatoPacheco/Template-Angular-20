# Proposal

## Why

Depois do `fix-button-bugs`, o `Button` ainda tem um typo no `title`, sobrescreve classes do usuário, permite cliques duplicados em `loading`, tem lacunas de acessibilidade e usa o padrão antigo de `@Input` + getter/setter, fora do padrão zoneless/signals do projeto (Angular 20).

## What Changes

- Corrigir o typo `'aecssar'` para `'acessar'` no título da ação `action`.
- Montar a classe do host sem espaços duplos e sem sobrescrever as classes do elemento.
- Durante `loading`: ignorar cliques, aplicar `aria-busy="true"` e manter o spinner.
- Marcar o ícone com `aria-hidden="true"` e remover o `&nbsp;`.
- Aceitar `aria-label` do usuário sem ser sobrescrito pelo `title` automático.
- Migrar `@Input` + signal privado + getter/setter para `input()` com `transform`, mantendo os mesmos nomes e aliases (`dropdown-item`).
- Adicionar `ChangeDetectionStrategy.OnPush`, remover `standalone: true` e os computeds que só repassam signals.
- Mover as tabelas `texts`, `titles`, `icons`, `actions`, `themes` e `sizes` para constantes de módulo.
- Atualizar `button.md`.

## Capabilities

### New Capabilities

### Modified Capabilities
- `ui-button`: novos requisitos de estado `loading` (bloqueio e `aria-busy`), acessibilidade do ícone, preservação de classes do usuário e título correto.

## Impact

- Código: `src/app/shared/ui/button/button.ts`, `button.html`, `button.scss`, `button.md`.
- API de template inalterada (mesmos inputs e aliases); inputs deixam de ser propriedades com getter/setter, então leituras programáticas como `buttonRef.loading` passam a `buttonRef.loading()`.
- Sem novas dependências.
