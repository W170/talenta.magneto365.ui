export type OmitedToggleCheckboxGroupProps = 'onChange' | 'defaultValue'

export interface IToggleCheckboxGroup<T = string>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, OmitedToggleCheckboxGroupProps> {
  /**
   * Disable all checkboxes inside the group.
   */
  disabled?: boolean
  /**
   * Initial selected values for uncontrolled usage.
   */
  defaultValue?: T[]
  /**
   * Shared name attribute for all checkbox inputs in the group.
   * Useful for native form submission; it is not auto-generated.
   */
  name?: string
  /**
   * Callback fired when the selected values change.
   */
  onChange?: (value: T[], event: React.ChangeEvent<HTMLInputElement>) => void
  /**
   * Prevent changing the selected values for all checkboxes inside the group.
   */
  readOnly?: boolean
  /**
   * Selected values. `undefined` keeps the group uncontrolled;
   * when a value is set it becomes controlled.
   */
  value?: T[]
}

export type TToggleCheckboxGroupDataProps = {
  disabled?: boolean
  readOnly?: boolean
}
