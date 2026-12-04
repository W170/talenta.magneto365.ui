import { TToggleCheckboxValue } from '../../ToggleCheckbox.interface'

export type OmitedToggleCheckboxGroupProps = 'onChange' | 'defaultValue'

export interface IToggleCheckboxGroup
  extends Omit<React.HTMLAttributes<HTMLDivElement>, OmitedToggleCheckboxGroupProps> {
  /**
   * Disable all checkboxes inside the group.
   */
  disabled?: boolean
  /**
   * Initial selected values for uncontrolled usage.
   */
  defaultValue?: TToggleCheckboxValue[]
  /**
   * Shared name attribute for all checkbox inputs in the group.
   * Useful for native form submission; it is not auto-generated.
   */
  name?: string
  /**
   * Callback fired when the selected values change.
   */
  onChange?: (value: TToggleCheckboxValue[], event: React.ChangeEvent<HTMLInputElement>) => void
  /**
   * Prevent changing the selected values for all checkboxes inside the group.
   */
  readOnly?: boolean
  /**
   * Controlled selected values.
   */
  value?: TToggleCheckboxValue[]
}

export type TToggleCheckboxGroupDataProps = {
  disabled?: boolean
  readOnly?: boolean
}
