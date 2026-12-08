# Proposal

## Why

Os setters de `@Input` dos componentes compartilhados repetem `if (value !== atual) { this._x.set(value); }`. O `signal.set()` já descarta valores iguais (`Object.is`) sem notificar `computed`/`effect`/template, e o Angular só invoca o setter quando o binding muda. A guarda é, portanto, redundante: soma ruído e ainda diverge do `Object.is` em `NaN`. Em `button-dropdown.action` ela é inconsistente (compara `value`, mas grava `value || null`).

## What Changes

- Remover a guarda `if (value !== atual)` dos setters cujo corpo é apenas `this._x.set(value)` (72 setters em 13 arquivos), mantendo `this._x.set(value)` direto.
- Em `button-dropdown.action`, manter só `this._action.set(value || null)`.
- **Manter** as guardas que protegem efeito colateral (5 setters): `user-form-search` (`data`, `params`, `searching` emitem outputs), `form-datepicker.mode` (chama `resetInternal()`) e `label.control` (reassina `events` e incrementa `_controlVersion`).
- Em `form-datepicker`, `minDate`, `maxDate` e `placeholder` ficam sem guarda; `mode` mantém a normalização e a guarda.
- Ajustar a change `standardize-video-inputs`: remover a exigência de comparar antes do `.set()` (proposal e tarefa 1.3), alinhando-a a esta change.
- Nomes públicos, defaults, tipos, transforms e comportamento externo permanecem inalterados.

Arquivos: `shared/ui/{video,button-dropdown,label,form-select,form-select-multiple,form-text,form-textarea,form-editor,form-radio,form-datepicker}`, `shared/directives/{form-element-base,form-check-base}.directive.ts` e `feature/user/ui/user-form-search`.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

Nenhuma — refatoração interna sem alteração de contrato ou comportamento. A change declara `skip_specs: true`.

## Impact

- Afetado: os arquivos listados acima e os artefatos de `openspec/changes/standardize-video-inputs`.
- Sem novas dependências nem mudança de templates ou da sintaxe de uso dos componentes.
- Risco baixo: comportamento reativo idêntico, pois o `set()` do signal já ignora valores iguais. Atenção apenas para não remover as 5 guardas com efeito colateral.
- Fora de escopo: migrar `@Input` com setter para `input()`.
