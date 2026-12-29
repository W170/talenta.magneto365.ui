import React, { useMemo } from 'react'
import { useFieldContext } from '../../../../Field.context'
import { MobileDrawer } from '@components/UI/molecules'
import styles from './FieldListResponsive.module.scss'
import { classNames } from '@shared/utils/common'

const cx = classNames.bind(styles)

const BaseComponent: React.FC = ({ children }) => {
  const { isFocused, isMobile, closeList } = useFieldContext()

  const Container = useMemo(() => (isMobile ? (MobileDrawer as React.ExoticComponent) : React.Fragment), [isMobile])

  const mobileProps = useMemo(
    () =>
      isMobile && {
        isOpen: isFocused,
        onClose: closeList,
        className: cx('magneto-ui-field-list-responsive'),
        modalClassName: cx('magneto-ui-field-list-responsive')
      },
    [closeList, isFocused, isMobile]
  )

  return <Container {...mobileProps}>{children}</Container>
}

export const FieldListResponsive = BaseComponent
