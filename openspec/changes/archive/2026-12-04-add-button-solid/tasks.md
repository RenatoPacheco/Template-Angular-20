# Tasks

## 1. Implementação

- [x] 1.1 Adicionar o input `solid` (`input(false, { transform: transformBoolean })`) em `button.ts`; verificar que `ng build` compila
- [x] 1.2 Aplicar a troca de `btn-outline-` por `btn-` no `hostClass` quando `solid` estiver ativo, para tema e ação; verificar no showcase que `theme="secondary" solid` gera `btn btn-secondary` e `action="delete" solid` gera `btn btn-danger`
- [x] 1.3 Verificar que `solid` não afeta `link` e `transparent` e que sem `solid` (ou com `[solid]="false"`) continua outline

## 2. Documentação e verificação

- [x] 2.1 Documentar `solid` em `button.md` com exemplo e a exceção de `link` e `transparent`; verificar que os exemplos batem com o comportamento
- [x] 2.2 Rodar `ng build` e conferir no showcase os botões com e sem `solid`
