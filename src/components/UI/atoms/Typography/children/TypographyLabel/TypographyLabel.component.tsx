import React, { forwardRef } from 'react'
import { typographyStyles, applyWrappers, omitTypographyProps } from '../../Typography.constant'
import { ITypographyLabel } from './TypographyLabel.interface'

const BaseComponent = ({ children, ...props }: ITypographyLabel, ref: React.ForwardedRef<HTMLLabelElement>) => {
  const { className, style } = typographyStyles({ ...props })

  return (
    <label {...omitTypographyProps(props)} className={className} style={style} ref={ref}>
      {applyWrappers(children, props)}
    </label>
  )
}

const Component = forwardRef<HTMLLabelElement, ITypographyLabel>(BaseComponent)

/**
 * Atom UI child component of Typography
 */
export const TypographyLabel = Component
