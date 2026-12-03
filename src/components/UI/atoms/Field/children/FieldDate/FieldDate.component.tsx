import React, { forwardRef, useCallback, useRef } from 'react'
import { IFieldDate } from './FieldDate.interface'
import { useFieldError } from '../../Field.hooks'
import { combineRefs } from '../../Field.constant'
import { classNames } from '@shared/utils/common'
import styles from './FieldDate.module.scss'

const cx = classNames.bind(styles)

const BaseComponent = (
  {
    className,
    disabled,
    error,
    inputClassName,
    prefix,
    prefixClassName,
    readOnly,
    size,
    suffix,
    suffixClassName,
    value,
    wrapper,
    ...props
  }: IFieldDate,
  ref: React.ForwardedRef<HTMLInputElement>
) => {
  const prefixRef = useRef<HTMLSpanElement | null>(null)
  const suffixRef = useRef<HTMLSpanElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useFieldError(error)

  const handleOnWrapperMouseDown = useCallback(
    (evt: React.MouseEvent) => {
      if (evt.defaultPrevented) return

      const target = evt.target as Node

      if (inputRef.current?.contains(target)) return
      if (prefixRef.current?.contains(target)) return
      if (suffixRef.current?.contains(target)) return

      if (disabled || readOnly) return

      evt.preventDefault()
      inputRef.current?.focus()
    },
    [disabled, readOnly]
  )

  return (
    <span
      {...wrapper}
      onMouseDown={handleOnWrapperMouseDown}
      data-lib="magneto-ui"
      data-slot="field-date"
      data-disabled={!!disabled}
      data-readonly={!!readOnly}
      data-error={!!error}
      data-size={size}
      data-type="date"
      className={cx(
        'magneto-ui-field-date-wrapper',
        disabled ? 'magneto-ui-field-date-wrapper--disabled' : '',
        readOnly ? 'magneto-ui-field-date-wrapper--readonly' : '',
        error ? 'magneto-ui-field-date-wrapper--error' : '',
        size ? `magneto-ui-field-date-wrapper--${size}` : '',
        className
      )}
    >
      {prefix && (
        <span ref={prefixRef} className={cx('magneto-ui-field-date-prefix', prefixClassName)}>
          {typeof prefix === 'function' ? prefix({ inputRef, prefixRef }) : prefix}
        </span>
      )}
      <input
        {...props}
        className={cx(
          'magneto-ui-field-date',
          !value ? 'magneto-ui-field-date--placeholder' : 'magneto-ui-field-date--value',
          inputClassName
        )}
        disabled={disabled}
        readOnly={readOnly}
        ref={(node) => combineRefs(node, inputRef, ref)}
        type="date"
        value={value}
      />
      {suffix && (
        <span ref={suffixRef} className={cx('magneto-ui-field-date-suffix', suffixClassName)}>
          {typeof suffix === 'function' ? suffix({ inputRef, suffixRef }) : suffix}
        </span>
      )}
    </span>
  )
}

const Component = forwardRef<HTMLInputElement, IFieldDate>(BaseComponent)

/**
 * Atom UI of field date. Same usage as Field.Input, without list support.
 */
export const FieldDate = Object.assign(Component, {})
