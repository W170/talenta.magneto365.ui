import React, { useCallback, useMemo, useState } from 'react'
import { getToggleCheckboxGroupDataProps } from './ToggleCheckboxGroup.constant'
import { IToggleCheckboxGroup } from './ToggleCheckboxGroup.interface'
import { TToggleCheckboxValue } from '../../ToggleCheckbox.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleCheckboxGroup.module.scss'

const cx = classNames.bind(styles)

export function useToggleCheckboxGroup(props: IToggleCheckboxGroup, ref: React.ForwardedRef<HTMLDivElement>) {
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

  const [uncontrolledValue, setUncontrolledValue] = useState<TToggleCheckboxValue[]>(defaultValue ?? [])

  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : uncontrolledValue

  const handleChange = useCallback(
    (optionValue: TToggleCheckboxValue, checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => {
      if (readOnly) return

      const nextValue = checked
        ? value.includes(optionValue)
          ? value
          : [...value, optionValue]
        : value.filter((item) => item !== optionValue)

      if (!isControlled) {
        setUncontrolledValue(nextValue)
      }
      onChange?.(nextValue, event)
    },
    [isControlled, onChange, readOnly, value]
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
    ...getToggleCheckboxGroupDataProps({ disabled, readOnly }),
    className: cx('magneto-ui-toggle-checkbox-group', className),
    ref,
    role: 'group' as const
  }

  return { children, contextValue, rootProps }
}
