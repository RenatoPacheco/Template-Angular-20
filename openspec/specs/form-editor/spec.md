# form-editor Specification

## Purpose

Definir a ação de limpar do campo de texto rico `app-form-editor`, incluindo a disponibilidade do botão nos estados do campo e o efeito da limpeza sobre o valor e o estado do formulário.

## Requirements

### Requirement: Botão de limpar na barra do editor
O editor habilitado SHALL exibir um botão "Limpar" na barra de ferramentas, tanto no modo básico quanto no modo completo.

#### Scenario: Editor habilitado no modo básico
- **WHEN** o editor está habilitado e é renderizado no modo básico
- **THEN** o botão "Limpar" aparece na barra de ferramentas

#### Scenario: Editor habilitado no modo completo
- **WHEN** o editor está habilitado e é renderizado no modo completo
- **THEN** o botão "Limpar" aparece na barra de ferramentas

### Requirement: Limpar apaga o conteúdo e restaura o estado inicial
A ação de limpar SHALL apagar todo o conteúdo do editor, definir o valor como `null` no `FormControl`, restaurar o estado pristine e untouched, e devolver o foco ao editor.

#### Scenario: Limpar campo preenchido
- **WHEN** o usuário aciona o botão "Limpar" em um editor com conteúdo
- **THEN** o conteúdo do editor fica vazio, o valor do `FormControl` é `null`, o campo fica pristine e untouched, e o editor recebe o foco

### Requirement: Botão de limpar desabilitado durante o carregamento
O botão "Limpar" SHALL ficar desabilitado enquanto `loading` estiver ativo, e a ação SHALL NOT alterar o valor nesse estado.

#### Scenario: Campo em carregamento
- **WHEN** `loading` está ativo
- **THEN** o botão "Limpar" fica desabilitado e o valor não muda ao tentar acioná-lo

#### Scenario: Fim do carregamento
- **WHEN** `loading` é desativado
- **THEN** o botão "Limpar" volta a ficar habilitado

### Requirement: Botão de limpar ausente quando somente leitura ou desabilitado
O editor SHALL NOT exibir o botão "Limpar" quando estiver em `readonly` ou desabilitado.

#### Scenario: Campo somente leitura
- **WHEN** o campo é configurado com `readonly`
- **THEN** a barra de ferramentas não contém o botão "Limpar"

#### Scenario: Campo desabilitado pelo control
- **WHEN** o `FormControl` é desabilitado
- **THEN** a barra de ferramentas não contém o botão "Limpar"

### Requirement: Campo marcado como tocado no blur
O editor SHALL marcar o campo como tocado quando o usuário sai do editor, e SHALL NOT marcá-lo como tocado apenas pelo foco.

#### Scenario: Foco não marca como tocado
- **WHEN** o usuário foca o editor sem alterar o conteúdo
- **THEN** o campo permanece não tocado

#### Scenario: Saída do editor marca como tocado
- **WHEN** o usuário sai do editor
- **THEN** o campo é marcado como tocado

### Requirement: Label aponta para o editor em todos os modos
O label do editor SHALL referenciar o id do editor em todos os blocos de renderização, incluindo o modo mobile.

#### Scenario: Modo mobile
- **WHEN** o editor é renderizado no modo mobile
- **THEN** o label aponta para o id do editor renderizado

### Requirement: Clicar no label foca o editor
Clicar no label de um editor habilitado SHALL mover o foco para o editor, e SHALL NOT mover o foco quando o clique ocorrer sobre um ícone de ajuda ou de erro do label.

#### Scenario: Clique no label com editor habilitado
- **WHEN** o usuário clica no label de um editor habilitado
- **THEN** o foco vai para o editor

#### Scenario: Clique no ícone de erro do label
- **WHEN** o usuário clica no ícone de erro do label
- **THEN** o foco não é movido para o editor

### Requirement: Carregamento sinaliza o estado no label
O editor SHALL exibir o indicador de carregamento no label e SHALL ficar somente leitura enquanto `loading` estiver ativo.

#### Scenario: Campo em carregamento
- **WHEN** `loading` está ativo
- **THEN** o label exibe o indicador de carregamento e o conteúdo fica somente leitura

#### Scenario: Fim do carregamento
- **WHEN** `loading` é desativado
- **THEN** o indicador some e o conteúdo volta a ser editável

### Requirement: Conteúdo vazio é nulo no FormControl
O editor SHALL gravar `null` no `FormControl` quando o conteúdo estiver vazio, isto é, quando o valor for string vazia `''`.

#### Scenario: Apagar todo o conteúdo
- **WHEN** o usuário apaga todo o conteúdo do editor e o valor emitido é `''`
- **THEN** o valor do `FormControl` passa a ser `null`

#### Scenario: Escrita programática vazia
- **WHEN** o `FormControl` recebe `''`
- **THEN** o valor do `FormControl` passa a ser `null` e o campo permanece não alterado
