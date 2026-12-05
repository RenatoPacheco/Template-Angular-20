# Spec Delta

## ADDED Requirements

### Requirement: Estilo sólido opcional
O botão SHALL aceitar o atributo booleano `solid`, que troca o estilo outline do tema ou da ação pelo estilo sólido equivalente, e o padrão SHALL continuar sendo outline.

#### Scenario: Tema com solid
- **WHEN** um template usa `<button app-button theme="secondary" solid>`
- **THEN** o botão possui as classes `btn` e `btn-secondary`, e não possui `btn-outline-secondary`

#### Scenario: Ação com solid
- **WHEN** um template usa `<button app-button action="delete" solid>`
- **THEN** o botão possui as classes `btn` e `btn-danger`

#### Scenario: Padrão outline
- **WHEN** um template usa `<button app-button theme="secondary">` sem `solid`
- **THEN** o botão possui `btn-outline-secondary`

#### Scenario: Valor falso explícito
- **WHEN** um template usa `<button app-button theme="secondary" [solid]="false">`
- **THEN** o botão possui `btn-outline-secondary`

### Requirement: Temas sem versão sólida
Os temas `link` e `transparent` MUST permanecer inalterados quando `solid` estiver ativo.

#### Scenario: Tema link com solid
- **WHEN** um template usa `<button app-button theme="link" solid>`
- **THEN** o botão possui `btn-link`

#### Scenario: Tema transparent com solid
- **WHEN** um template usa `<button app-button theme="transparent" solid>`
- **THEN** o botão possui `btn-transparent`
