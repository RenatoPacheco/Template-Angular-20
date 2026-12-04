# Proposal

## Why

O componente `Button` (`src/app/shared/ui/button`) tem bugs que o impedem de funcionar como documentado: o seletor não casa com `<button app-button>`, o fallback de conteúdo depende de leitura direta do DOM (não reativa, frágil em zoneless), o template aplica o texto como classe CSS e via `innerHTML`, e o tema `transparent` aponta para uma classe que não existe.

## What Changes

- Corrigir o seletor de `'button [app-button]'` para `'button[app-button]'`.
- Substituir `@if (!ref.hasChildNodes())` e o `<span #ref>` por `<ng-content>` com conteúdo padrão (ícone + texto), exibido apenas quando nada é projetado.
- Renderizar o texto com interpolação (`{{ textComputed() }}`) no lugar de `[innerHTML]` e remover `[class]="textComputed()"` do `<span>`.
- Criar a classe `.btn-transparent` em `button.scss` (fundo e borda transparentes, com estados hover, focus e disabled).
- Atualizar `button.md` nos pontos afetados.

## Capabilities

### New Capabilities
- `ui-button`: comportamento do botão padronizado (seletor, conteúdo projetado vs. fallback, renderização de texto/ícone e temas visuais).

### Modified Capabilities

## Impact

- Código: `src/app/shared/ui/button/button.ts`, `button.html`, `button.scss`, `button.md`.
- Usos existentes de `app-button` na aplicação: conteúdo projetado, inclusive texto puro, continua suprimindo o fallback; não há mudança de API.
- Sem novas dependências.
