import { TToggleRadioValue } from '../../ToggleRadio.interface'

export type OmitedToggleRadioGroupProps = 'onChange' | 'defaultValue'

export interface IToggleRadioGroup extends Omit<React.HTMLAttributes<HTMLDivElement>, OmitedToggleRadioGroupProps> {
  /**
   * Disable all radios inside the group.
   */
  disabled?: boolean
  /**
   * Initial selected value for uncontrolled usage.
   */
  defaultValue?: TToggleRadioValue
  /**
   * Shared name attribute for all radio inputs in the group.
   * Provide this when native form grouping or keyboard radio behavior is
   * required; it is not auto-generated. A dev warning is logged if omitted.
   */
  name?: string
  /**
   * Callback fired when the selected value changes.
   */
  onChange?: (value: TToggleRadioValue, event: React.ChangeEvent<HTMLInputElement>) => void
  /**
   * Prevent changing the selected value for all radios inside the group.
   */
  readOnly?: boolean
  /**
   * Controlled selected value.
   */
  value?: TToggleRadioValue
}

export type TToggleRadioGroupDataProps = {
  disabled?: boolean
  readOnly?: boolean
}
