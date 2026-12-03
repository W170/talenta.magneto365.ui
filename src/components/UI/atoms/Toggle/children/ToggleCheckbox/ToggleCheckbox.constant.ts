import type { TToggleCheckboxDataProps } from './ToggleCheckbox.interface'

export function getToggleCheckboxDataProps({
  checked,
  disabled,
  error,
  indeterminate,
  readOnly,
  size
}: TToggleCheckboxDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-checkbox',
    ...(checked !== undefined ? { 'data-checked': checked } : {}),
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(error !== undefined ? { 'data-error': error } : {}),
    ...(indeterminate !== undefined ? { 'data-indeterminate': indeterminate } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {}),
    ...(size !== undefined ? { 'data-size': size } : {})
  }
}
