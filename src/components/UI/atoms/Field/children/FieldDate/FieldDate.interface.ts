export type OmittedFieldDateProps = 'prefix' | 'size' | 'type'

export interface IFieldDate extends Omit<React.InputHTMLAttributes<HTMLInputElement>, OmittedFieldDateProps> {
  error?: boolean
  prefix?:
    | React.ReactNode
    | ((args: {
        inputRef: React.RefObject<HTMLInputElement>
        prefixRef: React.RefObject<HTMLSpanElement>
      }) => React.ReactNode)
  size?: 'small' | 'medium'
  suffix?:
    | React.ReactNode
    | ((args: {
        inputRef: React.RefObject<HTMLInputElement>
        suffixRef: React.RefObject<HTMLSpanElement>
      }) => React.ReactNode)
  wrapper?: Omit<React.HTMLAttributes<HTMLSpanElement>, 'className'>
  inputClassName?: string
  prefixClassName?: string
  suffixClassName?: string
}
