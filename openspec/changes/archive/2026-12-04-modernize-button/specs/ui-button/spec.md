# Spec Delta

## ADDED Requirements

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
