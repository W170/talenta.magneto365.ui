import React, { forwardRef } from 'react'
import { Area, Date, Input, Label, List } from './children'
import { FieldProvider } from './Field.context'
import { IField } from './Field.interface'

const BaseComponent = ({ children, ...props }: IField, ref: React.ForwardedRef<HTMLDivElement>) => {
  return (
    <FieldProvider {...props} fieldRef={ref}>
      {children}
    </FieldProvider>
  )
}

const Component = forwardRef<HTMLDivElement, IField>(BaseComponent)

/**
 * Atom UI of field. It includes Area, Date, Input, Label and List.
 */
export const Field = Object.assign(Component, { Area, Date, Input, Label, List })
