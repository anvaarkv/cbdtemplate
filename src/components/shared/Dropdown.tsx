import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

const Dropdown = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setIsOpen(false)}>
      <div className="relative flex justify-center">
        <i onClick={() => setIsOpen(!isOpen)} className="las la-ellipsis-v cursor-pointer text-2xl"></i>
        <ul className={`horiz-option ${isOpen ? 'show' : 'hide'}`}>{children}</ul>
      </div>
    </OutsideClickHandler>
  )
}

export default Dropdown
