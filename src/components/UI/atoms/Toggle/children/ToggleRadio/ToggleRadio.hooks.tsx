import React, { useCallback, useEffect } from 'react'
import { getToggleRadioDataProps } from './ToggleRadio.constant'
import { IToggleRadio, TToggleRadioValue } from './ToggleRadio.interface'
import { useToggleRadioContext } from './ToggleRadio.context'
import { classNames } from '@shared/utils/common'
import styles from './ToggleRadio.module.scss'

const cx = classNames.bind(styles)

export function useToggleRadio(props: IToggleRadio, ref: React.ForwardedRef<HTMLInputElement>) {
  const {
    checked: controlledChecked,
    children,
    className,
    defaultChecked,
    disabled: controlledDisabled,
    error,
    name: controlledName,
    onChange,
    onClick,
    radioClassName,
    readOnly: controlledReadOnly,
    size = 'xl',
    value,
    ...restInputProps
  } = props

  const group = useToggleRadioContext()

  const isInsideGroup = group.isInsideGroup
  const name = isInsideGroup ? group.name ?? controlledName : controlledName
  const disabled = Boolean(controlledDisabled || (isInsideGroup && group.disabled))
  const readOnly = Boolean(controlledReadOnly || (isInsideGroup && group.readOnly))
  const isControlled = isInsideGroup || controlledChecked !== undefined
  const checked = isInsideGroup ? value !== undefined && group.value === value : controlledChecked

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && isInsideGroup && value === undefined) {
      console.warn(
        '[Toggle.Radio] A Radio inside Radio.Group should provide a `value` prop. Without it, the option cannot be selected correctly.'
      )
    }
  }, [isInsideGroup, value])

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

      if (isInsideGroup && value !== undefined) {
        group.onChange?.(value as TToggleRadioValue, event)
      }
    },
    [group, isInsideGroup, onChange, readOnly, value]
  )

  const rootProps = {
    ...getToggleRadioDataProps({
      checked: isControlled ? !!checked : undefined,
      disabled,
      error,
      readOnly,
      size
    }),
    className: cx('magneto-ui-toggle-radio', `magneto-ui-toggle-radio--${size}`, className)
  }

  const inputProps: React.InputHTMLAttributes<HTMLInputElement> & {
    ref: React.ForwardedRef<HTMLInputElement>
  } = {
    ...restInputProps,
    ...(isControlled ? { checked: !!checked } : { defaultChecked }),
    'aria-invalid': error,
    'aria-readonly': readOnly,
    className: cx('magneto-ui-toggle-radio__input'),
    disabled,
    name,
    onChange: handleChange,
    onClick: handleClick,
    ref,
    type: 'radio',
    value: value === undefined ? undefined : String(value)
  }

  const content = children ? <span className={cx('magneto-ui-toggle-radio__content')}>{children}</span> : null

  return { content, inputProps, radioClassName, rootProps }
}
