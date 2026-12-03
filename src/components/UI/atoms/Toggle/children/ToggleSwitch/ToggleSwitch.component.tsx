import React, { forwardRef } from 'react'
import { useToggleSwitch } from './ToggleSwitch.hooks'
import { IToggleSwitch } from './ToggleSwitch.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleSwitch.module.scss'

const cx = classNames.bind(styles)

const BaseComponent = (props: IToggleSwitch, ref: React.ForwardedRef<HTMLInputElement>) => {
  const { content, inputProps, rootProps, switchClassName } = useToggleSwitch(props, ref)

  return (
    <div {...rootProps}>
      <span className={cx('magneto-ui-toggle-switch__control')}>
        <input {...inputProps} />
        <span className={cx('magneto-ui-toggle-switch__track', switchClassName)} aria-hidden="true">
          <span className={cx('magneto-ui-toggle-switch__track-slider')} />
        </span>
      </span>
      {content}
    </div>
  )
}

const Component = forwardRef<HTMLInputElement, IToggleSwitch>(BaseComponent)

/**
 * Atom UI child component of Toggle.
 */
export const ToggleSwitch = Object.assign(Component, {})
