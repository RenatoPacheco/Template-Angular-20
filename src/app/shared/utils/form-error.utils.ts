import { AbstractControl } from "@angular/forms";

/**
 * Regra de exibição de erro a partir de flags: o campo precisa estar inválido, tocado e alterado,
 * e o erro precisa estar habilitado.
 * @param invalid Indica se o campo está inválido
 * @param touched Indica se o campo foi tocado
 * @param dirty Indica se o campo foi alterado
 * @param enabledError Indica se a exibição de erro está habilitada
 * @returns `true` quando o erro deve ser exibido, caso contrário `false`
 */
export function shouldShowError(
  invalid: boolean, touched: boolean, dirty: boolean, enabledError: boolean
): boolean {
  return enabledError && invalid && touched && dirty;
}

/**
 * Indica se o erro de um controle deve ser exibido: o controle precisa estar inválido, ter sido tocado
 * e alterado, e o erro precisa estar habilitado.
 * @param control Controle a ser avaliado; `null` não exibe erro
 * @param enabledError Indica se a exibição de erro está habilitada
 * @returns `true` quando o erro deve ser exibido, caso contrário `false`
 */
export function isErrorVisible(control: AbstractControl | null, enabledError: boolean): boolean {
  return !!control && shouldShowError(control.invalid, control.touched, control.dirty, enabledError);
}
