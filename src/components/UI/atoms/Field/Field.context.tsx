import React, { createContext, useContext, useState, useCallback, useRef, useMemo } from 'react'
import { IFieldContext, IFieldProvider, TFieldScreenSizes } from './Field.interface'
import { useMediaQuery } from '@components/hooks'
import { classNames } from '@shared/utils/common'
import styles from './Field.module.scss'

const cx = classNames.bind(styles)

const FieldContext = createContext<IFieldContext | null>(null)

export const FieldProvider = ({ children, className, fieldRef, ...props }: IFieldProvider) => {
  const [breakpoint, setBreakpoint] = useState<TFieldScreenSizes | null>(null)
  const [hasError, setHasError] = useState<boolean | undefined>(undefined)
  const [isFocused, setIsFocused] = useState<boolean>(false)
  const [hasList, setHasList] = useState<boolean>(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const suppressFocusOpenRef = useRef(false)

  const isMobile = useMediaQuery(false, { [breakpoint || 'sm']: true })

  const isDesktop = useMemo(() => !isMobile, [isMobile])

  const onFocus = useCallback(() => {
    // Closing the mobile drawer returns focus to the field input. That restore
    // must not open the list again.
    if (suppressFocusOpenRef.current) return
    setIsFocused(true)
  }, [])

  const closeList = useCallback(() => {
    suppressFocusOpenRef.current = true
    setIsFocused(false)
    window.setTimeout(() => {
      suppressFocusOpenRef.current = false
    }, 600)
  }, [])

  const onBlur = useCallback(
    function <T>(evt?: React.FocusEvent<T>) {
      if (isMobile) return

      const nextTarget = (evt?.relatedTarget as Node) || document.activeElement

      if (nextTarget && wrapperRef.current?.contains(nextTarget)) return

      setIsFocused(false)
    },
    [isMobile]
  )

  return (
    <FieldContext.Provider
      value={{
        breakpoint,
        hasError,
        hasList,
        isDesktop,
        isFocused,
        isMobile,
        wrapperRef,
        onBlur,
        onFocus,
        closeList,
        setBreakpoint,
        setHasError,
        setHasList,
        setIsFocused
      }}
    >
      <div
        {...props}
        className={cx('magneto-ui-field', className)}
        data-lib="magneto-ui"
        data-slot="field"
        data-error={hasError}
        data-focused={isFocused}
        ref={fieldRef}
      >
        {children}
      </div>
    </FieldContext.Provider>
  )
}

export const useFieldContext = () => {
  const context = useContext(FieldContext)
  if (!context) {
    throw new Error('useFieldContext must be used within a FieldProvider')
  }
  return context
}
