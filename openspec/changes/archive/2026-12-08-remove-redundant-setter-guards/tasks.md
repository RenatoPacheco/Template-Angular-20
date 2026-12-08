# Tasks

## 1. Alinhar a change do vídeo

- [x] 1.1 Em `openspec/changes/standardize-video-inputs/proposal.md`, trocar o item "comparar o valor novo com o atual antes de `.set()`" por "atribuir direto com `.set()`", e verificar que o texto não exige mais a guarda
- [x] 1.2 Em `openspec/changes/standardize-video-inputs/tasks.md`, reescrever a tarefa 1.3 (guarda em 14 setters) para atribuição direta, e verificar com `openspec status --change standardize-video-inputs`

## 2. Setters de vídeo e botão

- [x] 2.1 Em `shared/ui/video/video.ts`, remover a guarda dos 15 setters (corpo só `.set()`) e verificar com `grep -n "if (value !==" src/app/shared/ui/video/video.ts` sem resultados
- [x] 2.2 Em `shared/ui/button-dropdown/button-dropdown.ts`, remover as 9 guardas e deixar `action` com `this._action.set(value || null)`; verificar que o dropdown segue renderizando tema, tamanho, `disabled` e `loading` no showcase

## 3. Setters de formulário

- [x] 3.1 Em `shared/directives/form-element-base.directive.ts` e `form-check-base.directive.ts`, remover as 11 guardas; verificar que os componentes que as herdam compilam
- [x] 3.2 Em `form-text`, `form-textarea`, `form-editor`, `form-radio`, `form-select` e `form-select-multiple`, remover as guardas (todas só `.set()`); verificar `grep` sem `if (value !==` restante nesses arquivos
- [x] 3.3 Em `form-datepicker.ts`, remover as guardas de `placeholder`, `minDate` e `maxDate`, mantendo a de `mode` (chama `resetInternal()`); verificar que trocar `mode` ainda reseta o valor

## 4. Setters de label e busca de usuário

- [x] 4.1 Em `label/label.ts`, remover as guardas de `text`, `class`, `for`, `title`, `enabledError`, `enabledHelper`, `state` e `loading`, mantendo a de `control`; verificar que o label ainda reage a mudanças de estado do controle
- [x] 4.2 Em `user-form-search.component.ts`, remover as guardas de `class` e `id`, mantendo `data`, `params` e `searching` (emitem outputs); verificar que os outputs não emitem em re-binding com o mesmo valor

## 5. Verificação final

- [x] 5.1 Rodar `grep -rn "if (value !==\|if (next !==" src/app` e confirmar que restam apenas as 5 guardas com efeito colateral
- [x] 5.2 Rodar `npx tsc --noEmit -p tsconfig.app.json`, `npx ng build --configuration development` e `ng test`, verificando que passam sem erros
- [x] 5.3 Conferir no showcase que os componentes alterados seguem reagindo a mudanças de input, sem alteração observável de comportamento
