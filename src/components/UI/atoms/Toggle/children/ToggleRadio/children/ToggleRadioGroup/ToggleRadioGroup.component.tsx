import React, { forwardRef } from 'react'
import { IToggleRadioGroup } from './ToggleRadioGroup.interface'
import { useToggleRadioGroup } from './ToggleRadioGroup.hooks'
import { RadioContext } from '../../ToggleRadio.context'

const BaseComponent = (props: IToggleRadioGroup, ref: React.ForwardedRef<HTMLDivElement>) => {
  const { children, contextValue, rootProps } = useToggleRadioGroup(props, ref)

  return (
    <RadioContext.Provider value={contextValue}>
      <div {...rootProps}>{children}</div>
    </RadioContext.Provider>
  )
}

const Component = forwardRef<HTMLDivElement, IToggleRadioGroup>(BaseComponent)

/**
 * Atom UI child component of Toggle.Radio.
 */
export const ToggleRadioGroup = Object.assign(Component, {})
