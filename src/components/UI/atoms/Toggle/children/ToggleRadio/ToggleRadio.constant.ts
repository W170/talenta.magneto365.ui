import type { TToggleRadioDataProps } from './ToggleRadio.interface'

export function getToggleRadioDataProps({ checked, disabled, error, readOnly, size }: TToggleRadioDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-radio',
    ...(checked !== undefined ? { 'data-checked': checked } : {}),
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(error !== undefined ? { 'data-error': error } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {}),
    ...(size !== undefined ? { 'data-size': size } : {})
  }
}
