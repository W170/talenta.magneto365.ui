import React, { useCallback, useEffect, useRef, useState } from 'react'
import { getToggleCheckboxDataProps } from './ToggleCheckbox.constant'
import { IToggleCheckbox, TToggleCheckboxValue } from './ToggleCheckbox.interface'
import { useToggleCheckboxContext } from './ToggleCheckbox.context'
import { combineRefs } from '../../Toggle.constant'
import { classNames } from '@shared/utils/common'
import styles from './ToggleCheckbox.module.scss'

const cx = classNames.bind(styles)

export function useToggleCheckbox(props: IToggleCheckbox, ref: React.ForwardedRef<HTMLInputElement>) {
  const {
    checked: controlledChecked,
    children,
    className,
    checkboxClassName,
    defaultChecked,
    disabled: controlledDisabled,
    error,
    indeterminate = false,
    name: controlledName,
    onChange,
    onClick,
    readOnly: controlledReadOnly,
    size = 'xl',
    value,
    ...restInputProps
  } = props

  const group = useToggleCheckboxContext()
  const inputRef = useRef<HTMLInputElement | null>(null)

  const isInsideGroup = group.isInsideGroup
  const name = isInsideGroup ? group.name ?? controlledName : controlledName
  const disabled = Boolean(controlledDisabled || (isInsideGroup && group.disabled))
  const readOnly = Boolean(controlledReadOnly || (isInsideGroup && group.readOnly))
  const isControlled = isInsideGroup || controlledChecked !== undefined
  const [uncontrolledChecked, setUncontrolledChecked] = useState(!!defaultChecked)
  const checked = isInsideGroup
    ? value !== undefined && (group.value?.includes(value) ?? false)
    : isControlled
    ? !!controlledChecked
    : uncontrolledChecked

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && isInsideGroup && value === undefined) {
      console.warn(
        '[Toggle.Checkbox] A Checkbox inside Checkbox.Group should provide a `value` prop. Without it, the option cannot be selected correctly.'
      )
    }
  }, [isInsideGroup, value])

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

      if (isInsideGroup && value !== undefined) {
        group.onChange?.(value as TToggleCheckboxValue, event.target.checked, event)
      }
    },
    [group, isControlled, isInsideGroup, onChange, readOnly, value]
  )

  const rootProps = {
    ...getToggleCheckboxDataProps({
      checked: !!checked,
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
    ...(isControlled ? { checked: !!checked } : { defaultChecked }),
    'aria-invalid': error,
    'aria-readonly': readOnly,
    ...(indeterminate ? { 'aria-checked': 'mixed' as const } : {}),
    className: cx('magneto-ui-toggle-checkbox__input'),
    disabled,
    name,
    onChange: handleChange,
    onClick: handleClick,
    ref: (node) => combineRefs(node, inputRef, ref),
    type: 'checkbox',
    value: value === undefined ? undefined : String(value)
  }

  const content = children ? <span className={cx('magneto-ui-toggle-checkbox__content')}>{children}</span> : null

  return { checkboxClassName, content, inputProps, rootProps }
}
