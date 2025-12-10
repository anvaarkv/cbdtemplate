import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'

const options = [
  { icon: 'las la-eye', label: 'Can View' },
  { icon: 'las la-pen', label: 'Can Edit' },
  { icon: 'las la-trash', label: 'Remove' }
]

const FilePermission = () => {
  const [selected, setSelected] = useState('Can View')
  const [opened, setOpened] = useState(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setOpened(false)}>
      <div className="relative">
        <div onClick={() => setOpened(!opened)} className="flex items-center gap-3 cursor-pointer">
          <span className="text-xs xxl:text-base">{selected}</span>
          <i className={`las la-angle-down text-sm xxl:text-xl ${opened ? 'rotate-180' : ''}`}></i>
        </div>
        <div className={`absolute top-0 shadow-lg z-10 right-full min-w-[150px] bg-neutral-0 dark:bg-neutral-904 p-3 flex flex-col gap-1 border border-neutral-30 dark:border-neutral-500 rounded-xl ${opened ? 'block' : 'hidden'}`}>
          {options.map((option, index) => (
            <span
              onClick={() => {
                setSelected(option.label), setOpened(false)
              }}
              key={index}
              className="flex w-full py-1 xxl:py-2 xxl:px-3 px-1.5 rounded-lg hover:bg-primary-50 duration-300 cursor-pointer items-center gap-2"
            >
              <i className={`${option.icon} text-xl`}></i> {option.label}
            </span>
          ))}
        </div>
      </div>
    </OutsideClickHandler>
  )
}

export default FilePermission
