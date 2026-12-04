import type { TToggleCheckboxGroupDataProps } from './ToggleCheckboxGroup.interface'

export function getToggleCheckboxGroupDataProps({ disabled, readOnly }: TToggleCheckboxGroupDataProps) {
  return {
    'data-lib': 'magneto-ui',
    'data-slot': 'toggle-checkbox-group',
    ...(disabled !== undefined ? { 'data-disabled': disabled } : {}),
    ...(readOnly !== undefined ? { 'data-readonly': readOnly } : {})
  }
}
