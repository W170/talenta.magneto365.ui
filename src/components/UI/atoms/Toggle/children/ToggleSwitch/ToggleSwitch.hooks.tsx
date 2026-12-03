import React, { useCallback, useState } from 'react'
import { getToggleSwitchDataProps } from './ToggleSwitch.constant'
import { IToggleSwitch } from './ToggleSwitch.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleSwitch.module.scss'

const cx = classNames.bind(styles)

export function useToggleSwitch(props: IToggleSwitch, ref: React.ForwardedRef<HTMLInputElement>) {
  const {
    checked,
    children,
    className,
    defaultChecked,
    disabled,
    error,
    switchClassName,
    onChange,
    onClick,
    readOnly,
    size = 'xl',
    ...restInputProps
  } = props

  const isControlled = checked !== undefined
  const [uncontrolledChecked, setUncontrolledChecked] = useState(!!defaultChecked)
  const dataChecked = isControlled ? !!checked : uncontrolledChecked

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLInputElement>) => {
      if (readOnly) {
        event.preventDefault()
      }
      onClick?.(event)
    },
    [onClick, readOnly]
  )

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (readOnly) {
        event.preventDefault()
        return
      }
      if (!isControlled) {
        setUncontrolledChecked(event.target.checked)
      }
      onChange?.(event)
    },
    [isControlled, onChange, readOnly]
  )

  const rootProps = {
    ...getToggleSwitchDataProps({ checked: dataChecked, disabled, error, readOnly, size }),
    className: cx('magneto-ui-toggle-switch', `magneto-ui-toggle-switch--${size}`, className)
  }

  const inputProps: React.InputHTMLAttributes<HTMLInputElement> & {
    ref: React.ForwardedRef<HTMLInputElement>
  } = {
    ...restInputProps,
    ...(isControlled ? { checked } : { defaultChecked }),
    'aria-checked': dataChecked,
    'aria-invalid': error,
    'aria-readonly': readOnly,
    className: cx('magneto-ui-toggle-switch__input'),
    disabled,
    onChange: handleChange,
    onClick: handleClick,
    ref,
    role: 'switch',
    type: 'checkbox'
  }

  const content = children ? <span className={cx('magneto-ui-toggle-switch__content')}>{children}</span> : null

  return { content, inputProps, rootProps, switchClassName }
}
