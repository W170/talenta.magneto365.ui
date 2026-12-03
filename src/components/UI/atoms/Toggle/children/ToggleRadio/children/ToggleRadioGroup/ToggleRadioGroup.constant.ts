import type { TToggleRadioGroupDataProps } from './ToggleRadioGroup.interface'

export function getToggleRadioGroupDataProps({ disabled, readOnly }: TToggleRadioGroupDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-radio-group',
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {})
  }
}
