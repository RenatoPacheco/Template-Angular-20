import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { InputVariant, transformBoolean } from '@app/shared/utils';

export type ButtonSizeType = 'sm'|'md'|'lg';

export type ButtonType = 'button'|'submit'|'reset';

export type ButtonActionType = 
| 'edit'|'delete'|'view'|'save'|'cancel' 
| 'submit'|'reset'|'download'|'upload' 
| 'search'|'filter'|'sort'|'refresh'|'add' 
| 'remove'|'approve'|'reject'|'archive'
| 'unarchive'|'enable'|'disable'|'lock'|'unlock'
| 'notify'|'next'|'previous'|'copy'|'action';

export type ButtonThemeType = InputVariant|'link'|'transparent';

const SIZES: Record<ButtonSizeType, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg'
};

const TEXTS: Record<ButtonActionType, string> = {
  'edit': 'Editar',
  'delete': 'Excluir',
  'view': 'Visualizar',
  'save': 'Salvar',
  'cancel': 'Cancelar',
  'submit': 'Enviar',
  'reset': 'Redefinir',
  'download': 'Baixar',
  'upload': 'Enviar',
  'search': 'Pesquisar',
  'filter': 'Filtrar',
  'sort': 'Ordenar',
  'refresh': 'Atualizar',
  'add': 'Adicionar',
  'remove': 'Remover',
  'approve': 'Aprovar',
  'reject': 'Rejeitar',
  'archive': 'Arquivar',
  'unarchive': 'Desarquivar',
  'enable': 'Habilitar',
  'disable': 'Desabilitar',
  'lock': 'Bloquear',
  'unlock': 'Desbloquear',
  'notify': 'Notificar',
  'next': 'Próximo',
  'previous': 'Anterior',
  'copy': 'Copiar',
  'action': 'Ações'
};

const TITLES: Record<ButtonActionType, string> = {
  'edit': 'clique aqui para editar',
  'delete': 'clique aqui para excluir',
  'view': 'clique aqui para visualizar',
  'save': 'clique aqui para salvar',
  'cancel': 'clique aqui para cancelar',
  'submit': 'clique aqui para enviar',
  'reset': 'clique aqui para redefinir',
  'download': 'clique aqui para baixar',
  'upload': 'clique aqui para enviar',
  'search': 'clique aqui para pesquisar',
  'filter': 'clique aqui para filtrar',
  'sort': 'clique aqui para ordenar',
  'refresh': 'clique aqui para atualizar',
  'add': 'clique aqui para adicionar',
  'remove': 'clique aqui para remover',
  'approve': 'clique aqui para aprovar',
  'reject': 'clique aqui para rejeitar',
  'archive': 'clique aqui para arquivar',
  'unarchive': 'clique aqui para desarquivar',
  'enable': 'clique aqui para habilitar',
  'disable': 'clique aqui para desabilitar',
  'lock': 'clique aqui para bloquear',
  'unlock': 'clique aqui para desbloquear',
  'notify': 'clique aqui para notificar',
  'next': 'clique aqui para ir para o próximo',
  'previous': 'clique aqui para ir para o anterior',
  'copy': 'clique aqui para copiar',
  'action': 'clique aqui para acessar as ações'
};

const ICONS: Record<ButtonActionType, string> = {
  edit: 'fa fa-pencil',
  delete: 'fa fa-trash',
  view: 'fa fa-eye',
  save: 'fa fa-save',
  cancel: 'fa fa-times',
  submit: 'fa fa-check',
  reset: 'fa fa-refresh',
  download: 'fa fa-download',
  upload: 'fa fa-upload',
  search: 'fa fa-search',
  filter: 'fa fa-filter',
  sort: 'fa fa-sort',
  refresh: 'fa fa-refresh',
  add: 'fa fa-plus',
  remove: 'fa fa-minus',
  approve: 'fa fa-check-circle',
  reject: 'fa fa-times-circle',
  archive: 'fa fa-archive',
  unarchive: 'fa fa-folder-open',
  enable: 'fa fa-toggle-on',
  disable: 'fa fa-toggle-off',
  lock: 'fa fa-lock',
  unlock: 'fa fa-unlock',
  copy: 'fa fa-copy',
  notify: 'fa fa-bell',
  next: 'fa fa-arrow-right',
  previous: 'fa fa-arrow-left',
  action: 'fa fa-cog'
};

const ACTIONS: Record<ButtonActionType, string> = {
  edit: 'btn btn-outline-primary',
  delete: 'btn btn-outline-danger',
  view: 'btn btn-outline-secondary',
  save: 'btn btn-outline-success',
  cancel: 'btn btn-outline-warning',
  submit: 'btn btn-outline-info',
  reset: 'btn btn-outline-secondary',
  download: 'btn btn-outline-primary',
  upload: 'btn btn-outline-secondary',
  search: 'btn btn-outline-info',
  filter: 'btn btn-outline-secondary',
  sort: 'btn btn-outline-secondary',
  refresh: 'btn btn-outline-secondary',
  add: 'btn btn-outline-success',
  remove: 'btn btn-outline-danger',
  approve: 'btn btn-outline-success',
  reject: 'btn btn-outline-danger',
  archive: 'btn btn-outline-secondary',
  unarchive: 'btn btn-outline-secondary',
  enable: 'btn btn-outline-success',
  disable: 'btn btn-outline-danger',
  lock: 'btn btn-outline-secondary',
  unlock: 'btn btn-outline-secondary',
  copy: 'btn btn-outline-secondary',
  notify: 'btn btn-outline-secondary',
  next: 'btn btn-outline-primary',
  previous: 'btn btn-outline-primary',
  action: 'btn btn-outline-secondary'
};

const THEMES: Record<ButtonThemeType, string> = {
  '' : 'btn btn-outline-primary',
  error: 'btn btn-outline-danger',
  primary: 'btn btn-outline-primary',
  secondary: 'btn btn-outline-secondary',
  success: 'btn btn-outline-success',
  warning: 'btn btn-outline-warning',
  info: 'btn btn-outline-info',
  danger: 'btn btn-outline-danger',
  light: 'btn btn-outline-light',
  dark: 'btn btn-outline-dark',
  link: 'btn btn-link',
  transparent: 'btn btn-transparent'
};

@Component({
  selector: 'button[app-button]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[title]': 'hostTitle()',
    '[class]': 'hostClass()',
    '[type]': 'type()',
    '[disabled]': 'disabled()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '(click)': 'blockWhenLoading($event)',
    '(keydown)': 'blockKeyWhenLoading($event)'
  }
})
export class Button {

  public readonly type = input<ButtonType>('button');
  public readonly text = input('');
  public readonly title = input('');
  public readonly disabled = input(false, { transform: transformBoolean });
  public readonly loading = input(false, { transform: transformBoolean });
  public readonly class = input('');
  public readonly theme = input<ButtonThemeType>('');
  public readonly action = input<ButtonActionType|null, ButtonActionType|null|undefined>(null, {
    transform: (value) => value || null
  });
  public readonly size = input<ButtonSizeType>('md');
  public readonly solid = input(false, { transform: transformBoolean });
  public readonly dropdownItem = input(false, {
    alias: 'dropdown-item',
    transform: transformBoolean
  });

  protected hostClass = computed(() => {
    const theme = this.theme();
    const action = this.action();

    let themeFinal = THEMES[theme] || THEMES[''];

    if (!theme && action) {
      themeFinal = ACTIONS[action] || themeFinal;
    }

    if (this.solid()) {
      themeFinal = themeFinal.replace('btn-outline-', 'btn-');
    }

    return [
      themeFinal,
      SIZES[this.size()],
      this.class(),
      this.dropdownItem() ? 'dropdown-item' : ''
    ].filter(Boolean).join(' ');
  });

  protected iconComputed = computed(() => {
    if (this.loading()) {
      return 'fa fa-spinner fa-spin';
    }

    const action = this.action();
    return action ? ICONS[action] || '' : '';
  });

  protected textComputed = computed(() => {
    const action = this.action();
    return this.text() || (action ? TEXTS[action] || '' : '');
  });

  protected hostTitle = computed(() => {
    const action = this.action();
    return this.title() || (action ? TITLES[action] || '' : '');
  });

  protected blockWhenLoading(event: Event): void {
    if (this.loading()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  protected blockKeyWhenLoading(event: KeyboardEvent): void {
    if (this.loading() && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
