# Proposal

## Why

No showcase, o "Input password" (`type="password"` com `control-secret`) não revela o valor: ao acionar "mostrar", o botão alterna mas o input continua `password`. A causa é que `typeComputed` em `FormText` devolve o `type` declarado ao revelar, e esse tipo já é `password`. O caso foi perdido no refactor `ac7b2e8`, e nenhum teste usa `type="password"` com `control-secret`.

## What Changes

- `FormText.typeComputed`: ao revelar, `password` passa a ser renderizado como `text` (como `search` já era); os demais tipos continuam usando o `type` declarado.
- Spec `form-text`: o requisito de alternância passa a prever `password` revelado e o novo cenário correspondente.
- Testes: cobrir `type="password"` com `control-secret` ao revelar e ao ocultar de novo.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `form-text`: o requisito "Alternância entre mascarado e revelado" passa a dizer que `password` revelado é renderizado como `text`, junto com `search`.

## Impact

- `src/app/shared/ui/form-text/form-text.ts` e `form-text.spec.ts`
- Showcase `showcase-form-page` passa a funcionar sem alteração
