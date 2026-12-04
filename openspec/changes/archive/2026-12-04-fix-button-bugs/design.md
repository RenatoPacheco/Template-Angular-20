# Design

## Context

Ver proposal.md - Why. O `Button` usa `@Input` com signals internos, template com `<span #ref>` + `ng-content` e `host` bindings. O projeto é zoneless (Angular 20), então o template não deve depender de leituras imperativas do DOM. Não há estilo próprio: `button.scss` está vazio.

## Goals / Non-Goals

**Goals:**
- Corrigir os quatro bugs (seletor, conteúdo projetado, renderização de texto, `btn-transparent`) sem alterar a API pública de inputs.

**Non-Goals:**
- Migrar para `input()`, `OnPush`, acessibilidade (`aria-busy`, `aria-label`), mover tabelas para constantes de módulo e corrigir typos. Ficam para uma mudança futura.

## Decisions

1. **Seletor `button[app-button]`.** Casa o atributo no próprio `button`, como documentado. Alternativa descartada: manter o espaço, que casa apenas descendentes.

2. **Conteúdo padrão via `<ng-content>`.** O template passa a ser `<ng-content>` contendo o ícone e o texto como fallback. É reativo, funciona em zoneless e trata texto puro como conteúdo projetado. Alternativas descartadas: `contentChild` com diretiva marcadora (não enxerga nós de texto e exigiria alterar os usos atuais) e input booleano explícito (muda a API).

3. **Texto por interpolação.** `{{ textComputed() }}` no lugar de `[innerHTML]`, o que evita risco de XSS e remove a dependência de sanitização. Remove-se `[class]="textComputed()"` do `<span>`.

4. **`.btn-transparent` em `button.scss`.** Definido com fundo e borda transparentes, `color: inherit`, e estados `:hover`, `:focus-visible` e `:disabled`. Como o estilo do componente tem encapsulamento, a regra usa `:host(.btn-transparent)` para atingir o próprio botão. Alternativa descartada: remover o tema do tipo, que é breaking.

## Risks / Trade-offs

- [Whitespace ser tratado como conteúdo projetado, por exemplo `<button app-button> </button>`] → Com `preserveWhitespaces: false` (padrão) o Angular remove esse espaço; validar manualmente nos usos existentes.
- [Usos que dependiam do seletor com espaço] → Buscar usos de `app-button` e confirmar que estão todos no próprio `button`.
- [Budget de estilos de componente (4kB/8kB)] → A regra adicionada é pequena.
