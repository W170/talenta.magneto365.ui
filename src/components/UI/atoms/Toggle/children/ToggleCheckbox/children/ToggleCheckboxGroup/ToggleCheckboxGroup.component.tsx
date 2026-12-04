import React, { forwardRef } from 'react'
import { IToggleCheckboxGroup } from './ToggleCheckboxGroup.interface'
import { useToggleCheckboxGroup } from './ToggleCheckboxGroup.hooks'
import { CheckboxContext } from '../../ToggleCheckbox.context'

function BaseComponent<T = string>(props: IToggleCheckboxGroup<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const { children, contextValue, rootProps } = useToggleCheckboxGroup(props, ref)

  return (
    <CheckboxContext.Provider value={contextValue}>
      <div {...rootProps}>{children}</div>
    </CheckboxContext.Provider>
  )
}

/**
 * Atom UI child component of Toggle.Checkbox.
 */
export const ToggleCheckboxGroup = forwardRef(BaseComponent) as <T = string>(
  props: IToggleCheckboxGroup<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => React.ReactElement
