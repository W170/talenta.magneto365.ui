import React, { forwardRef } from 'react'
import { useToggleRadio } from './ToggleRadio.hooks'
import { IToggleRadio } from './ToggleRadio.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleRadio.module.scss'
import { ToggleRadioGroup } from './children'

const cx = classNames.bind(styles)

const BaseComponent = (props: IToggleRadio, ref: React.ForwardedRef<HTMLInputElement>) => {
  const { content, inputProps, radioClassName, rootProps } = useToggleRadio(props, ref)

  return (
    <div {...rootProps}>
      <span className={cx('magneto-ui-toggle-radio__control')}>
        <input {...inputProps} />
        <span className={cx('magneto-ui-toggle-radio__indicator', radioClassName)} aria-hidden="true" />
      </span>
      {content}
    </div>
  )
}

const Component = forwardRef<HTMLInputElement, IToggleRadio>(BaseComponent)

/**
 * Atom UI child component of Toggle.
 */
export const ToggleRadio = Object.assign(Component, { Group: ToggleRadioGroup })
