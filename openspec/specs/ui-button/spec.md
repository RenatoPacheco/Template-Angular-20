# ui-button Specification

## Purpose

Define o comportamento do botão padronizado da aplicação: como é aplicado a um elemento `button`, como alterna entre conteúdo projetado e conteúdo padrão (ícone e texto), e como os temas visuais são resolvidos.

## Requirements

### Requirement: Aplicação no elemento button
O componente SHALL ser ativado pelo atributo `app-button` diretamente em um elemento `button`, e MUST NOT ser ativado por elementos descendentes de um `button`.

#### Scenario: Atributo no próprio botão
- **WHEN** um template usa `<button app-button action="save"></button>`
- **THEN** o componente é ativado e aplica classe, título e tipo ao próprio botão

#### Scenario: Atributo em descendente de botão
- **WHEN** um template usa `<button><span app-button></span></button>`
- **THEN** o componente não é ativado

### Requirement: Conteúdo padrão quando nada é projetado
Quando nenhum conteúdo é projetado no botão, o componente SHALL exibir o ícone e o texto resolvidos pela ação, pelo `text` e pelo estado `loading`.

#### Scenario: Botão sem conteúdo projetado
- **WHEN** um template usa `<button app-button action="save"></button>`
- **THEN** o botão exibe o ícone `fa fa-save` e o texto `Salvar`

#### Scenario: Texto manual sobrescreve o padrão
- **WHEN** um template usa `<button app-button action="delete" text="Apagar item"></button>`
- **THEN** o botão exibe o texto `Apagar item` e o ícone da ação `delete`

### Requirement: Conteúdo projetado substitui o padrão
Quando há qualquer conteúdo projetado, inclusive texto puro, o componente SHALL exibir somente o conteúdo projetado e MUST NOT exibir o ícone nem o texto padrão.

#### Scenario: Texto puro projetado
- **WHEN** um template usa `<button app-button theme="danger">Remover tudo</button>`
- **THEN** o botão exibe somente `Remover tudo`

#### Scenario: Elemento projetado
- **WHEN** um template usa `<button app-button><i class="fa fa-bomb"></i> Remover tudo</button>`
- **THEN** o botão exibe o ícone e o texto projetados, sem o ícone e o texto padrão

### Requirement: Texto renderizado como texto simples
O componente SHALL renderizar o texto do botão como texto simples, sem interpretar HTML, e MUST NOT usar o texto como nome de classe CSS.

#### Scenario: Texto com marcação HTML
- **WHEN** `text` contém `<b>Salvar</b>`
- **THEN** o botão exibe literalmente `<b>Salvar</b>` e nenhum elemento `b` é criado

#### Scenario: Texto não vira classe
- **WHEN** o botão exibe o texto `Salvar`
- **THEN** o elemento que contém o texto não possui a classe `Salvar`

### Requirement: Tema transparent
O tema `transparent` SHALL produzir um botão com fundo e borda transparentes, com estados visíveis de hover, foco e desabilitado.

#### Scenario: Tema transparent aplicado
- **WHEN** um template usa `<button app-button theme="transparent" text="Fechar"></button>`
- **THEN** o botão recebe a classe `btn-transparent` com fundo e borda transparentes

#### Scenario: Estados do tema transparent
- **WHEN** o usuário passa o mouse, foca o botão ou o botão está desabilitado
- **THEN** o estilo reflete o estado correspondente, e o botão desabilitado fica com opacidade reduzida
