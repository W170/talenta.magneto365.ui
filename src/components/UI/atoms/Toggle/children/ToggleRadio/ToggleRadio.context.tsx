import { createContext, useContext } from 'react'
import { IToggleRadioContext } from './ToggleRadio.interface'

const initialValue: IToggleRadioContext = {
  isInsideGroup: false
}

export const RadioContext = createContext<IToggleRadioContext>(initialValue)

export const useToggleRadioContext = () => {
  return useContext(RadioContext)
}
