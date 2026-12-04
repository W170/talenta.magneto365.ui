import { createContext, useContext } from 'react'
import { IToggleCheckboxContext } from './ToggleCheckbox.interface'

const initialValue: IToggleCheckboxContext = {
  isInsideGroup: false
}

export const CheckboxContext = createContext<IToggleCheckboxContext>(initialValue)

export const useToggleCheckboxContext = () => {
  return useContext(CheckboxContext)
}
