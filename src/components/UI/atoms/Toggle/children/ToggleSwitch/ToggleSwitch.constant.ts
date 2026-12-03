import type { TToggleSwitchDataProps } from './ToggleSwitch.interface'

export function getToggleSwitchDataProps({ checked, disabled, error, readOnly, size }: TToggleSwitchDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-switch',
    ...(checked !== undefined ? { 'data-checked': checked } : {}),
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(error !== undefined ? { 'data-error': error } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {}),
    ...(size !== undefined ? { 'data-size': size } : {})
  }
}
