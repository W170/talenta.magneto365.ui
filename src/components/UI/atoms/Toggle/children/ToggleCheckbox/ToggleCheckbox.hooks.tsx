import React, { useCallback, useEffect, useRef, useState } from 'react'
import { getToggleCheckboxDataProps } from './ToggleCheckbox.constant'
import { IToggleCheckbox } from './ToggleCheckbox.interface'
import { combineRefs } from '../../Toggle.constant'
import { classNames } from '@shared/utils/common'
import styles from './ToggleCheckbox.module.scss'

const cx = classNames.bind(styles)

export function useToggleCheckbox(props: IToggleCheckbox, ref: React.ForwardedRef<HTMLInputElement>) {
  const {
    checked,
    children,
    className,
    checkboxClassName,
    defaultChecked,
    disabled,
    error,
    indeterminate = false,
    onChange,
    onClick,
    readOnly,
    size = 'xl',
    ...restInputProps
  } = props

  const inputRef = useRef<HTMLInputElement | null>(null)
  const isControlled = checked !== undefined
  const [uncontrolledChecked, setUncontrolledChecked] = useState(!!defaultChecked)
  const dataChecked = isControlled ? !!checked : uncontrolledChecked

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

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
    ...getToggleCheckboxDataProps({
      checked: dataChecked,
      disabled,
      error,
      indeterminate,
      readOnly,
      size
    }),
    className: cx('magneto-ui-toggle-checkbox', `magneto-ui-toggle-checkbox--${size}`, className)
  }

  const inputProps: React.InputHTMLAttributes<HTMLInputElement> & {
    ref: (node: HTMLInputElement | null) => void
  } = {
    ...restInputProps,
    ...(isControlled ? { checked } : { defaultChecked }),
    'aria-invalid': error,
    'aria-readonly': readOnly,
    ...(indeterminate ? { 'aria-checked': 'mixed' as const } : {}),
    className: cx('magneto-ui-toggle-checkbox__input'),
    disabled,
    onChange: handleChange,
    onClick: handleClick,
    ref: (node) => combineRefs(node, inputRef, ref),
    type: 'checkbox'
  }

  const content = children ? <span className={cx('magneto-ui-toggle-checkbox__content')}>{children}</span> : null

  return { checkboxClassName, content, inputProps, rootProps }
}
