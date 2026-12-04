import React, { forwardRef } from 'react'
import { useToggleCheckbox } from './ToggleCheckbox.hooks'
import { IToggleCheckbox } from './ToggleCheckbox.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleCheckbox.module.scss'
import { ToggleCheckboxGroup } from './children'

const cx = classNames.bind(styles)

const BaseComponent = (props: IToggleCheckbox, ref: React.ForwardedRef<HTMLInputElement>) => {
  const { checkboxClassName, content, inputProps, rootProps } = useToggleCheckbox(props, ref)

  return (
    <div {...rootProps}>
      <span className={cx('magneto-ui-toggle-checkbox__control')}>
        <input {...inputProps} />
        <span className={cx('magneto-ui-toggle-checkbox__box', checkboxClassName)} aria-hidden="true" />
      </span>
      {content}
    </div>
  )
}

const Component = forwardRef<HTMLInputElement, IToggleCheckbox>(BaseComponent)

/**
 * Atom UI child component of Toggle.
 */
export const ToggleCheckbox = Object.assign(Component, { Group: ToggleCheckboxGroup })
