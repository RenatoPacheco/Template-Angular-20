## MODIFIED Requirements

### Requirement: Alternância entre mascarado e revelado
O campo com `control-secret` SHALL alternar entre o modo mascarado e o revelado pelo botão de ação, e ao revelar SHALL usar o `type` declarado, exceto `password` e `search`, que SHALL ser renderizados como `text`.

#### Scenario: Revelar valor
- **WHEN** o usuário aciona "mostrar" em um campo `type="email"` mascarado
- **THEN** o input passa a ser `email` e o botão oferecido passa a ser "ocultar"

#### Scenario: Ocultar novamente
- **WHEN** o usuário aciona "ocultar" em um campo revelado
- **THEN** o input volta a ser `password` e o botão oferecido volta a ser "mostrar"

#### Scenario: Tipo search revelado
- **WHEN** o campo é `type="search"` com `control-secret` revelado
- **THEN** o input é renderizado como `text`

#### Scenario: Tipo password revelado
- **WHEN** o campo é `type="password"` com `control-secret` e o usuário aciona "mostrar"
- **THEN** o input é renderizado como `text` e o botão oferecido passa a ser "ocultar"
