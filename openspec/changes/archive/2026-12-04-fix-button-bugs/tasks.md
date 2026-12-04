# Tasks

## 1. Seletor e template

- [x] 1.1 Alterar o seletor em `button.ts` para `'button[app-button]'`; verificar com `grep` que todos os usos de `app-button` estão no próprio `<button>` e que `ng build` compila
- [x] 1.2 Reescrever `button.html` com `<ng-content>` contendo o ícone e o texto como fallback, removendo `<span #ref>` e `@if`; verificar que `<button app-button action="save">` mostra ícone e texto e que `<button app-button>Texto</button>` mostra só o texto
- [x] 1.3 Trocar `[innerHTML]` por `{{ textComputed() }}` e remover `[class]="textComputed()"` do `<span>`; verificar que `text="<b>x</b>"` aparece literalmente e que o span não recebe classe com o texto

## 2. Tema transparent

- [x] 2.1 Definir `:host(.btn-transparent)` em `button.scss` com fundo e borda transparentes, `color: inherit` e estados hover, `:focus-visible` e `:disabled`; verificar visualmente com `theme="transparent"` em `ng serve` e que `ng build` respeita o budget de estilos

## 3. Documentação e verificação

- [x] 3.1 Atualizar `button.md` (seletor, conteúdo projetado com fallback, texto como texto simples, tema `transparent`); verificar que os exemplos do documento batem com o comportamento
- [x] 3.2 Rodar `ng build` e conferir manualmente, nas telas que usam `app-button` (showcases), que não há regressão visual ou de fallback
