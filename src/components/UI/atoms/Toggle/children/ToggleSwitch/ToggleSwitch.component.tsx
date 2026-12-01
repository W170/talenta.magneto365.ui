import React, { forwardRef, useCallback } from 'react'
import { getToggleSwitchDataProps, getToggleSwitchControlProps } from './ToggleSwitch.constant'
import { IToggleSwitch } from './ToggleSwitch.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleSwitch.module.scss'

const cx = classNames.bind(styles)

const BaseComponent = (props: IToggleSwitch, ref: React.ForwardedRef<HTMLInputElement>) => {
  const { children, className, error, switchClassName, onChange, onClick, readOnly, ...inputProps } = props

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
      onChange?.(event)
    },
    [onChange, readOnly]
  )

  return (
    <div {...getToggleSwitchDataProps({ ...props, error })} className={cx('magneto-ui-toggle-switch', className)}>
      <span className={cx('magneto-ui-toggle-switch__control')}>
        <input
          {...inputProps}
          {...getToggleSwitchControlProps({ ...props, ref, onChange: handleChange, onClick: handleClick })}
          className={cx('magneto-ui-toggle-switch__input')}
        />
        <span className={cx('magneto-ui-toggle-switch__track', switchClassName)} aria-hidden="true">
          <span className={cx('magneto-ui-toggle-switch__track-slider')} />
        </span>
      </span>
      {children ? (
        <span className={cx('magneto-ui-toggle-switch__content')}>
          {typeof children === 'function' ? children({}) : children}
        </span>
      ) : null}
    </div>
  )
}

const Component = forwardRef<HTMLInputElement, IToggleSwitch>(BaseComponent)

/**
 * Atom UI child component of Toggle.
 */
export const ToggleSwitch = Object.assign(Component, {})
