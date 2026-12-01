import type { TToggleSwitchDataProps, TToggleSwitchControlProps } from './ToggleSwitch.interface'

export function getToggleSwitchDataProps({ checked, disabled, error, readOnly }: TToggleSwitchDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-switch',
    ...(checked !== undefined ? { 'data-checked': checked } : {}),
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(error !== undefined ? { 'data-error': error } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {})
  }
}

export function getToggleSwitchControlProps({
  error,
  onChange,
  onClick,
  readOnly,
  ref
}: TToggleSwitchControlProps) {
  return {
    'aria-invalid': error,
    'aria-readonly': readOnly,
    onChange,
    onClick,
    ref,
    role: 'switch',
    type: 'checkbox'
  }
}
