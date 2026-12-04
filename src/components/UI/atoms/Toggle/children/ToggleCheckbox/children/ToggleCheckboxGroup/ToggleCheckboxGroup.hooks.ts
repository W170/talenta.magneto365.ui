import React, { useCallback, useMemo, useState } from 'react'
import { getToggleCheckboxGroupDataProps } from './ToggleCheckboxGroup.constant'
import { IToggleCheckboxGroup } from './ToggleCheckboxGroup.interface'
import { TToggleCheckboxValue } from '../../ToggleCheckbox.interface'
import { classNames } from '@shared/utils/common'
import styles from './ToggleCheckboxGroup.module.scss'

const cx = classNames.bind(styles)

export function useToggleCheckboxGroup<T = string>(
  props: IToggleCheckboxGroup<T>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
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

  const [uncontrolledValue, setUncontrolledValue] = useState<T[]>(() => defaultValue ?? [])

  const isControlled = controlledValue !== undefined
  const value = useMemo(
    () => (isControlled ? controlledValue : uncontrolledValue) ?? [],
    [controlledValue, isControlled, uncontrolledValue]
  )

  const handleChange = useCallback(
    (optionValue: TToggleCheckboxValue, checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => {
      if (readOnly) return

      const typedOption = optionValue as T
      const nextValue = checked
        ? value.includes(typedOption)
          ? value
          : [...value, typedOption]
        : value.filter((item) => item !== typedOption)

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
