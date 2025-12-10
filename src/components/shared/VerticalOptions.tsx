import { cn } from '@/utils/cn'
import React from 'react'
import { useClickAway } from 'react-use'

const VerticalOptions = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const dropdown = React.useRef(null)
  useClickAway(dropdown, () => setIsOpen(false))
  return (
    <div className="relative flex justify-center" ref={dropdown}>
      <i onClick={() => setIsOpen(!isOpen)} className="las la-ellipsis-v cursor-pointer text-2xl"></i>
      <ul className={cn('horiz-option', isOpen ? 'show' : 'hide')}>
        <li>
          <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
            <i className="las la-share-alt-square text-xl"></i> Share
          </span>
        </li>
        <li>
          <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
            <i className="las la-download text-xl"></i> Download
          </span>
        </li>
        <li>
          <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
            <i className="las la-trash text-xl"></i> Delete
          </span>
        </li>
      </ul>
    </div>
  )
}

export default VerticalOptions
