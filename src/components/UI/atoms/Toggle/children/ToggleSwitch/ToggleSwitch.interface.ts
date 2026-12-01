export type TToggleSwitchChildren = React.ReactNode | ((args: Record<string, never>) => React.ReactNode)

export interface IToggleSwitch extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  /**
   * Optional content rendered next to the switch. Not part of the clickable area.
   */
  children?: TToggleSwitchChildren
  /**
   * Visual error state for the switch track.
   */
  error?: boolean
  /**
   * Class name for the visual track element.
   */
  switchClassName?: string
}

export type TToggleSwitchControlProps = {
  error?: boolean
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  onClick?: React.MouseEventHandler<HTMLInputElement>
  readOnly?: boolean
  ref?: React.ForwardedRef<HTMLInputElement>
}

export type TToggleSwitchDataProps = {
  checked?: boolean
  disabled?: boolean
  error?: boolean
  readOnly?: boolean
}