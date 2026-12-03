export type TToggleRadioValue = string | number | boolean

export type TToggleRadioChildren = React.ReactNode

export type TToggleRadioSize = 'xl' | '3xl'

export interface IToggleRadio
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'children' | 'size'> {
  /**
   * Optional content next to the radio. For accessible name and click on text,
   * pass `Typography.Label` (or another native label) as children with `htmlFor`
   * matching this control's `id`.
   */
  children?: TToggleRadioChildren
  /**
   * Visual error state for the radio indicator.
   */
  error?: boolean
  /**
   * Class name for the visual indicator element.
   */
  radioClassName?: string
  /**
   * Radio indicator size. Matches scale tokens: `xl` is 20x20, `3xl` is 28x28.
   */
  size?: TToggleRadioSize
  /**
   * Value of the radio option. Used by Toggle.Radio.Group to track selection.
   */
  value?: TToggleRadioValue
}

export interface IToggleRadioContext {
  disabled?: boolean
  isInsideGroup: boolean
  name?: string
  onChange?: (value: TToggleRadioValue, event: React.ChangeEvent<HTMLInputElement>) => void
  readOnly?: boolean
  value?: TToggleRadioValue
}

export type TToggleRadioDataProps = {
  checked?: boolean
  disabled?: boolean
  error?: boolean
  readOnly?: boolean
  size?: string
}
