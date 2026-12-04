import React, { forwardRef } from 'react'
import { IToggleCheckboxGroup } from './ToggleCheckboxGroup.interface'
import { useToggleCheckboxGroup } from './ToggleCheckboxGroup.hooks'
import { CheckboxContext } from '../../ToggleCheckbox.context'

const BaseComponent = (props: IToggleCheckboxGroup, ref: React.ForwardedRef<HTMLDivElement>) => {
  const { children, contextValue, rootProps } = useToggleCheckboxGroup(props, ref)

  return (
    <CheckboxContext.Provider value={contextValue}>
      <div {...rootProps}>{children}</div>
    </CheckboxContext.Provider>
  )
}

const Component = forwardRef<HTMLDivElement, IToggleCheckboxGroup>(BaseComponent)

/**
 * Atom UI child component of Toggle.Checkbox.
 */
export const ToggleCheckboxGroup = Object.assign(Component, {})
