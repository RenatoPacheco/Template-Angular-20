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

### Requirement: Estado de carregamento bloqueia a interação
Enquanto `loading` for verdadeiro, o botão SHALL ignorar cliques e ativação por teclado, SHALL expor `aria-busy="true"` e SHALL exibir o ícone de spinner, sem ficar desabilitado.

#### Scenario: Clique durante loading
- **WHEN** `loading` é verdadeiro e o usuário clica no botão
- **THEN** nenhum evento de clique é disparado para o consumidor

#### Scenario: Atributo de acessibilidade
- **WHEN** `loading` é verdadeiro
- **THEN** o botão possui `aria-busy="true"`, e quando `loading` volta a falso o atributo é removido

#### Scenario: Foco preservado
- **WHEN** `loading` é verdadeiro
- **THEN** o botão continua focável e não recebe o atributo `disabled`

### Requirement: Ícone decorativo
O ícone padrão do botão SHALL ser ocultado de tecnologias assistivas e MUST NOT conter espaço não separável.

#### Scenario: Ícone do fallback
- **WHEN** o botão exibe o conteúdo padrão
- **THEN** o elemento do ícone possui `aria-hidden="true"` e não possui conteúdo textual

### Requirement: Preservação de classes do usuário
O botão SHALL aplicar suas classes de tema, tamanho e `dropdown-item` sem remover classes definidas pelo consumidor no elemento, e MUST NOT gerar classes vazias ou espaços duplicados.

#### Scenario: Classe estática do consumidor
- **WHEN** um template usa `<button app-button class="ms-2" theme="primary">`
- **THEN** o botão possui `btn`, `btn-outline-primary` e `ms-2`

#### Scenario: Tamanho md
- **WHEN** `size` é `md`
- **THEN** a lista de classes não contém entradas vazias nem espaços consecutivos

### Requirement: Rótulo acessível do consumidor
Quando o consumidor define `aria-label`, o botão SHALL mantê-lo, e o título automático da ação MUST NOT substituí-lo.

#### Scenario: aria-label definido
- **WHEN** um template usa `<button app-button action="edit" aria-label="Editar usuário">`
- **THEN** o botão mantém `aria-label="Editar usuário"`

### Requirement: Título padrão da ação action
O título padrão da ação `action` SHALL ser escrito corretamente em português.

#### Scenario: Título da ação action
- **WHEN** um template usa `<button app-button action="action">` sem `title`
- **THEN** o título é `clique aqui para acessar as ações`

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
