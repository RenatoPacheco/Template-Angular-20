# Tasks

## 1. Correções e acessibilidade

- [x] 1.1 Corrigir o typo `aecssar` para `acessar` em `button.ts`; verificar com `grep` que não resta ocorrência
- [x] 1.2 Marcar o ícone com `aria-hidden="true"` e remover o `&nbsp;` em `button.html`; verificar no DOM do showcase
- [x] 1.3 Implementar bloqueio de clique/teclado e `aria-busy` em `loading` (sem `disabled`), com reforço em `button.scss`; verificar com `[loading]="true"` e `(click)` que o evento não dispara, o botão segue focável e `aria-busy="true"` aparece
- [x] 1.4 Montar classes do host sem vazios/espaços duplos e preservando `class` estático; verificar `class="ms-2"` junto de `theme="primary"` e `size="md"` no DOM
- [x] 1.5 Garantir que `aria-label` do consumidor permanece com `title` automático; verificar no DOM com `action="edit" aria-label="..."`

## 2. Modernização

- [x] 2.1 Buscar com `grep` leituras programáticas das propriedades do Button; verificar que a lista de usos afetados está vazia ou ajustada
- [x] 2.2 Migrar para `input()` com `transform` mantendo nomes e alias `dropdown-item`, remover `standalone: true`, `hostType` e `hostDisabled`, e adicionar `OnPush`; verificar `ng build` sem erros
- [x] 2.3 Mover `texts`, `titles`, `icons`, `actions`, `themes` e `sizes` para constantes de módulo; verificar `ng build` e que o comportamento visual do showcase não muda

## 3. Documentação e verificação

- [x] 3.1 Atualizar `button.md` (loading com bloqueio e `aria-busy`, classes do consumidor, `aria-label`, mudança de leitura dos inputs); verificar que os exemplos batem com o comportamento
- [x] 3.2 Rodar `ng build` e conferir no showcase os botões com `action`, texto projetado, `loading` e `transparent`
