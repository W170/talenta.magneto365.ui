import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { getToggleRadioGroupDataProps } from './ToggleRadioGroup.constant'
import { IToggleRadioGroup } from './ToggleRadioGroup.interface'
import { TToggleRadioValue } from '../../ToggleRadio.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleRadioGroup.module.scss'

const cx = classNames.bind(styles)

export function useToggleRadioGroup<T = string>(props: IToggleRadioGroup<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const {
    children,
    className,
    defaultValue,
    disabled,
    name,
    onChange,
    readOnly,
    value: controlledValue,
    ...groupProps
  } = props

  const [uncontrolledValue, setUncontrolledValue] = useState<T | undefined>(defaultValue)

  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : uncontrolledValue

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && !name) {
      console.warn(
        '[Toggle.Radio.Group] Provide a `name` prop when native form grouping or keyboard radio behavior is required. It is not auto-generated.'
      )
    }
  }, [name])

  const handleChange = useCallback(
    (nextValue: TToggleRadioValue, event: React.ChangeEvent<HTMLInputElement>) => {
      if (readOnly) return

      const typedValue = nextValue as T

      if (!isControlled) {
        setUncontrolledValue(typedValue)
      }
      onChange?.(typedValue, event)
    },
    [isControlled, onChange, readOnly]
  )

  const contextValue = useMemo(
    () => ({
      disabled,
      isInsideGroup: true,
      name,
      onChange: handleChange,
      readOnly,
      value
    }),
    [disabled, handleChange, name, readOnly, value]
  )

  const rootProps = {
    ...groupProps,
    ...getToggleRadioGroupDataProps({ disabled, readOnly }),
    className: cx('magneto-ui-toggle-radio-group', className),
    ref,
    role: 'radiogroup' as const
  }

  return { children, contextValue, rootProps }
}
