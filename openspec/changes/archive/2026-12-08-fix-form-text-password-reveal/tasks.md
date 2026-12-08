# Tasks

## 1. Correção do tipo ao revelar

- [x] 1.1 Em `form-text.ts`, fazer `typeComputed` devolver `text` para `password` quando o modo secreto está revelado, mantendo `search` sempre como `text`; verificar que `ng build` compila.
- [x] 1.2 Em `form-text.spec.ts`, adicionar um host `type="password"` com `control-secret` e testes de: iniciar como `password`, revelar para `text` com o botão "ocultar", e ocultar de volta a `password`; verificar que `ng test` passa e que os novos testes falham sem a correção.

## 2. Verificação

- [x] 2.1 Rodar `ng test` e `ng build` completos; verificar que não há regressão e que o "Input password" do showcase revela o valor.
