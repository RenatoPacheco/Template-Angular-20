# Design

## Context

Ver proposal.md - Why. O `Button` usa `@Input` com signals privados e getters/setters, tabelas como propriedades de instância e `[class]` no host. Projeto zoneless, Angular 20.3. Consumidores usam os inputs só via template (`theme`, `action`, `text`, `title`, `size`, `type`, `disabled`, `loading`, `class`, `dropdown-item`).

## Goals / Non-Goals

**Goals:**
- Mesma API de template, implementação com `input()`, `OnPush` e constantes de módulo.
- Atender os requisitos novos da spec `ui-button`.

**Non-Goals:**
- Novos temas, ações ou tamanhos; mudança visual além do já especificado.

## Decisions

1. **`input()` com `transform`.** Cada input vira `input<T>(default, { transform })`; `dropdown-item` mantém `alias`. Alternativa descartada: manter `@Input` (verboso e fora do padrão).

2. **Classes sem sobrescrever o consumidor.** Trocar `[class]` composto por `[class]` apenas com as classes do componente: com Angular 20 o binding `[class]` mescla com `class` estático, então o input `class` fica como compatibilidade e é concatenado sem vazios via `filter(Boolean).join(' ')`. Validar em `ng serve` que `class="ms-2"` permanece.

3. **Bloqueio em `loading`.** Host listener de `click` e `keydown` (Enter/Espaço) que chama `preventDefault()` e `stopImmediatePropagation()` quando `loading`; `[attr.aria-busy]` com `true` ou `null`; `pointer-events: none` via `:host([aria-busy='true'])` como reforço visual/mouse. Não usa `disabled`, para manter foco. Alternativa descartada: `disabled` (perde foco e altera visual).

4. **`aria-label` do consumidor.** O título automático continua em `title`, sem tocar em `aria-label`, que já é atributo estático preservado pelo Angular.

5. **Constantes de módulo e `OnPush`.** Tabelas movidas para fora da classe; removidos `hostType` e `hostDisabled`, e `standalone: true`.

## Risks / Trade-offs

- [`stopImmediatePropagation` depende da ordem dos listeners; listener do consumidor no mesmo elemento pode rodar antes] → Validar manualmente com `(click)` em botão `loading`; se falhar, adicionar `pointer-events: none` como proteção principal e documentar a limitação.
- [Leituras programáticas `ref.loading` quebram com `input()`] → Buscar usos com `grep` antes de migrar; nenhum uso em template é afetado.
- [`aria-busy` com `pointer-events: none` impede tooltip/title durante loading] → Aceitável.
