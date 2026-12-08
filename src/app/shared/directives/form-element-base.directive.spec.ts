import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

import { FormElementBase } from './form-element-base.directive';

@Component({
  selector: 'app-test-element',
  template: ''
})
class TestElement extends FormElementBase<string | Date> {
  public readonly show = this.showError;
  public readonly host = this.hostClass;

  public commit(value: string | Date | null): void {
    this.commitValue(value);
  }

  public blur(): void {
    this.emitBlur();
  }

  public empty(value: string | Date | null): boolean {
    return this.isEmpty(value);
  }
}

@Component({
  imports: [ ReactiveFormsModule, TestElement ],
  template: `<app-test-element [formControl]="control" />`
})
class Host {
  control = new FormControl<string | Date | null>(null, Validators.required);
}

function setup(prepare?: (host: Host) => void) {
  TestBed.configureTestingModule({ imports: [ Host ], providers: [ provideZonelessChangeDetection() ] });
  const fixture = TestBed.createComponent(Host);
  prepare?.(fixture.componentInstance);
  fixture.detectChanges();

  return {
    fixture,
    host: fixture.componentInstance,
    element: fixture.debugElement.query(By.directive(TestElement)).componentInstance as TestElement
  };
}

describe('FormElementBase', () => {

  it('reflete o estado inicial do control na primeira renderização', () => {
    const { element } = setup(host => {
      host.control.markAsTouched();
      host.control.markAsDirty();
    });

    expect(element.status).toBe('INVALID');
    expect(element.touched).toBeTrue();
    expect(element.dirty).toBeTrue();
    expect(element.show()).toBeTrue();
  });

  it('isDisabled e isActive acompanham control.disable() e enable()', () => {
    const { fixture, host, element } = setup();
    expect(element.isDisabled()).toBeFalse();
    expect(element.isActive()).toBeTrue();

    host.control.disable();
    fixture.detectChanges();
    expect(element.isDisabled()).toBeTrue();
    expect(element.isActive()).toBeFalse();

    host.control.enable();
    fixture.detectChanges();
    expect(element.isDisabled()).toBeFalse();
    expect(element.isActive()).toBeTrue();
  });

  it('showError só é verdadeiro com inválido, tocado, alterado e habilitado', () => {
    const { fixture, host, element } = setup();
    expect(element.show()).toBeFalse();

    host.control.markAsTouched();
    fixture.detectChanges();
    expect(element.show()).toBeFalse();

    host.control.markAsDirty();
    fixture.detectChanges();
    expect(element.show()).toBeTrue();

    element.enabledError = false;
    expect(element.show()).toBeFalse();
  });

  it('isEditable depende de readonly, disabled e loading', () => {
    const { fixture, host, element } = setup();
    expect(element.isEditable()).toBeTrue();

    element.loading = true;
    expect(element.isEditable()).toBeFalse();
    element.loading = false;

    element.readonly = true;
    expect(element.isEditable()).toBeFalse();
    element.readonly = false;

    host.control.disable();
    fixture.detectChanges();
    expect(element.isEditable()).toBeFalse();

    host.control.enable();
    fixture.detectChanges();
    expect(element.isEditable()).toBeTrue();
  });

  it('isViewOnly é verdadeiro com readonly ou loading, e ignora disabled', () => {
    const { fixture, host, element } = setup();
    expect(element.isViewOnly()).toBeFalse();

    element.readonly = true;
    expect(element.isViewOnly()).toBeTrue();
    element.readonly = false;

    element.loading = true;
    expect(element.isViewOnly()).toBeTrue();
    element.loading = false;

    host.control.disable();
    fixture.detectChanges();
    expect(element.isViewOnly()).toBeFalse();
  });

  it('hostClass inclui a classe do consumidor sem espaço sobrando', () => {
    const { element } = setup();
    expect(element.host()).toBe('form-group mb-3');

    element.class = 'col-6';
    expect(element.host()).toBe('form-group mb-3 col-6');
  });

  it('isEmpty não trata Date como vazio', () => {
    const { element } = setup();

    expect(element.empty(new Date())).toBeFalse();
    expect(element.empty(null)).toBeTrue();
    expect(element.empty('')).toBeTrue();
    expect(element.empty('a')).toBeFalse();
  });

  it('commitValue atualiza o modelo uma vez e marca dirty', () => {
    const { host, element } = setup();
    const values: (string | Date | null)[] = [];
    host.control.valueChanges.subscribe(value => values.push(value));

    element.commit('abc');
    element.commit('abc');

    expect(values).toEqual(['abc']);
    expect(host.control.dirty).toBeTrue();
  });

  it('blur marca o control como touched', () => {
    const { host, element } = setup();

    element.blur();

    expect(host.control.touched).toBeTrue();
  });

  it('clear redefine o control para null, pristine e untouched', () => {
    const { host, element } = setup();
    element.commit('abc');
    element.blur();

    element.clear();

    expect(host.control.value).toBeNull();
    expect(host.control.pristine).toBeTrue();
    expect(host.control.untouched).toBeTrue();
  });
});
