export type TToggleCheckboxValue = string | number | boolean

export type TToggleCheckboxChildren = React.ReactNode

export type TToggleCheckboxSize = 'xl' | '3xl'

export interface IToggleCheckbox
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'size' | 'value'> {
  /**
   * Optional content next to the checkbox. For accessible name and click on text,
   * pass `Typography.Label` (or another native label) as children with `htmlFor`
   * matching this control's `id`.
   */
  children?: TToggleCheckboxChildren
  /**
   * Visual error state for the checkbox box.
   */
  error?: boolean
  /**
   * Visual mixed state only. Does not change the stored checked value.
   * Set via the native input.indeterminate IDL property.
   */
  indeterminate?: boolean
  /**
   * Class name for the visual box element.
   */
  checkboxClassName?: string
  /**
   * Checkbox box size. Matches scale tokens: `xl` is 20x20, `3xl` is 28x28.
   */
  size?: TToggleCheckboxSize
  /**
   * Value of the checkbox option. Used by Toggle.Checkbox.Group to track selection.
   */
  value?: TToggleCheckboxValue
}

export interface IToggleCheckboxContext {
  disabled?: boolean
  isInsideGroup: boolean
  name?: string
  onChange?: (value: TToggleCheckboxValue, checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void
  readOnly?: boolean
  value?: TToggleCheckboxValue[]
}

export type TToggleCheckboxDataProps = {
  checked?: boolean
  disabled?: boolean
  error?: boolean
  indeterminate?: boolean
  readOnly?: boolean
  size?: string
}
