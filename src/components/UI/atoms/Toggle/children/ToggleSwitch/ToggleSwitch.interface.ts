export type TToggleSwitchChildren = React.ReactNode

export type TToggleSwitchSize = 'xl' | '3xl'

export interface IToggleSwitch extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'children' | 'size'> {
  /**
   * Optional content next to the switch. For accessible name and click on text,
   * pass `Typography.Label` (or another native label) as children with `htmlFor`
   * matching this control's `id`.
   */
  children?: TToggleSwitchChildren
  /**
   * Visual error state for the switch track.
   */
  error?: boolean
  /**
   * Switch track size. Matches scale tokens: `xl` is 20px tall, `3xl` is 28px tall.
   */
  size?: TToggleSwitchSize
  /**
   * Class name for the visual track element.
   */
  switchClassName?: string
}

export type TToggleSwitchDataProps = {
  checked?: boolean
  disabled?: boolean
  error?: boolean
  readOnly?: boolean
  size?: string
}
