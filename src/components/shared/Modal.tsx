import { cn } from '@/utils/cn'
import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  modalClass?: string
  title?: string
  overlayClass?: string
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, modalClass, title, overlayClass }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      document.body.style.overflowY = 'hidden'
      document.body.style.paddingRight = '17px'
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false)
        document.body.style.overflowY = 'auto'
        document.body.style.paddingRight = '0'
      }, 500) // Duration of the fade-out animation
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!isVisible && !isOpen) return null

  return createPortal(
    <div className={cn('fixed inset-0 z-[99] overflow-y-auto grid place-items-center bg-neutral-900/80 dark:bg-bg4/90 text-neutral-700 dark:text-neutral-20', 'transition-opacity duration-300 ease-in-out', isOpen ? 'opacity-100' : 'opacity-0', overlayClass)} onClick={onClose}>
      <div className={cn('relative white-box rounded-lg shadow-lg max-w-lg w-full max-sm:w-[95%] my-6', 'transition-all duration-300 ease-in-out', isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0', modalClass)} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between bb-dashed-n30">
          <h4>{title}</h4>
          <i className="las la-times cursor-pointer text-xl" onClick={onClose}></i>
        </div>
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal
