import React, { forwardRef } from 'react'
import { IToggleRadioGroup } from './ToggleRadioGroup.interface'
import { useToggleRadioGroup } from './ToggleRadioGroup.hooks'
import { RadioContext } from '../../ToggleRadio.context'

function BaseComponent<T = string>(props: IToggleRadioGroup<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  const { children, contextValue, rootProps } = useToggleRadioGroup(props, ref)

  return (
    <RadioContext.Provider value={contextValue}>
      <div {...rootProps}>{children}</div>
    </RadioContext.Provider>
  )
}

/**
 * Atom UI child component of Toggle.Radio.
 */
export const ToggleRadioGroup = forwardRef(BaseComponent) as <T = string>(
  props: IToggleRadioGroup<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => React.ReactElement
