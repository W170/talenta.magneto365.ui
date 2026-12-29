import React, { forwardRef, useCallback, useRef } from 'react'
import { IFieldInput, FieldInputTypeEnum } from './FieldInput.interface'
import { useFieldListContext } from '../FieldList/FieldList.context'
import { useFieldError, useFieldFocus } from '../../Field.hooks'
import { useFieldContext } from '../../Field.context'
import { combineRefs } from '../../Field.constant'
import { classNames } from '@shared/utils/common'
import styles from './FieldInput.module.scss'

const cx = classNames.bind(styles)

const BaseComponent = (
  {
    align = 'left',
    className,
    disabled,
    error,
    inputClassName,
    onFocus: controlledOnFocus,
    placeholder,
    prefix,
    prefixClassName,
    preserveFocus,
    readOnly,
    size,
    suffix,
    suffixClassName,
    type,
    value,
    wrapper,
    ...props
  }: IFieldInput,
  ref: React.ForwardedRef<HTMLInputElement>
) => {
  const prefixRef = useRef<HTMLSpanElement | null>(null)
  const suffixRef = useRef<HTMLSpanElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const { hasList, setIsFocused, isFocused, isMobile } = useFieldContext()

  const listContext = useFieldListContext()

  const { handleOnFocus } = useFieldFocus<HTMLInputElement>({
    disabled,
    readOnly,
    ref: inputRef,
    onFocus: controlledOnFocus
  })

  useFieldError(error)

  const handleLocalOnFocus = useCallback(
    (evt: React.FocusEvent<HTMLInputElement>) => {
      if (hasList) handleOnFocus(evt)
      // The outer field blurs on mobile so the list drawer can open without
      // keeping the keyboard on the page input. App focus handlers such as
      // select() refocus a blurred input, which fires focus again and overflows
      // the stack. The search input inside the list keeps focus so the user can type.
      if (isMobile && !preserveFocus && hasList && !listContext?.isInsideList) {
        evt.target.blur()
        return
      }
      controlledOnFocus?.(evt)
    },
    [controlledOnFocus, hasList, handleOnFocus, isMobile, listContext?.isInsideList, preserveFocus]
  )

  const handleOnWrapperMouseDown = useCallback(
    (evt: React.MouseEvent) => {
      if (evt.defaultPrevented) return

      const target = evt.target as Node

      if (inputRef.current?.contains(target)) return
      if (prefixRef.current?.contains(target)) return
      if (suffixRef.current?.contains(target)) return

      if (disabled || readOnly) return

      if (hasList) {
        setIsFocused(true)
      }

      evt.preventDefault()

      const input = inputRef.current

      input?.focus()

      if (input && typeof input.value === 'string' && type !== FieldInputTypeEnum.BUTTON) {
        const len = input.value.length
        input.setSelectionRange(len, len)
      }
    },
    [disabled, hasList, readOnly, setIsFocused, type]
  )

  if (type && !Object.values(FieldInputTypeEnum).includes(type as FieldInputTypeEnum)) return null

  return (
    <span
      {...wrapper}
      onMouseDown={handleOnWrapperMouseDown}
      data-lib="magneto-ui"
      data-slot="field-input"
      data-disabled={!!disabled}
      data-readonly={!!readOnly}
      data-error={!!error}
      data-size={size}
      data-type={type}
      className={cx(
        'magneto-ui-field-input-wrapper',
        disabled ? 'magneto-ui-field-input-wrapper--disabled' : '',
        readOnly ? 'magneto-ui-field-input-wrapper--readonly' : '',
        error ? 'magneto-ui-field-input-wrapper--error' : '',
        size ? `magneto-ui-field-input-wrapper--${size}` : '',
        type ? `magneto-ui-field-input-wrapper--${type}` : '',
        isMobile && !listContext?.isInsideList ? 'magneto-ui-field-input-wrapper--mobile' : '',
        !listContext?.isInsideList && hasList && isFocused && !isMobile
          ? 'magneto-ui-field-input-wrapper--list-opened'
          : '',
        className
      )}
    >
      {prefix && (
        <span ref={prefixRef} className={cx('magneto-ui-field-input-prefix', prefixClassName)}>
          {typeof prefix === 'function'
            ? prefix({ inputRef, prefixRef, opened: hasList === true && isFocused })
            : prefix}
        </span>
      )}
      <input
        {...props}
        className={cx(
          'magneto-ui-field-input',
          isMobile && !listContext?.isInsideList ? 'magneto-ui-field-input-wrapper--mobile' : '',
          align ? `magneto-ui-field-input--${align}` : '',
          type === FieldInputTypeEnum.BUTTON
            ? !value
              ? 'magneto-ui-field-input--button-placeholder'
              : 'magneto-ui-field-input--button-value'
            : '',
          inputClassName
        )}
        disabled={disabled}
        onFocus={handleLocalOnFocus}
        placeholder={placeholder}
        readOnly={readOnly}
        ref={(node) => combineRefs(node, inputRef, ref)}
        type={type}
        value={type === FieldInputTypeEnum.BUTTON ? (!value ? placeholder : value) : value}
      />
      {suffix && (
        <span ref={suffixRef} className={cx('magneto-ui-field-input-suffix', suffixClassName)}>
          {typeof suffix === 'function'
            ? suffix({ inputRef, suffixRef, opened: hasList === true && isFocused })
            : suffix}
        </span>
      )}
    </span>
  )
}

const Component = forwardRef<HTMLInputElement, IFieldInput>(BaseComponent)

/**
 * Atom UI of field. It includes .
 */
export const FieldInput = Object.assign(Component, {})
