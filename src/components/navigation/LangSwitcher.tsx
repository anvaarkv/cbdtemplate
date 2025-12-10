import { cn } from '@/utils/cn'
import { useLayout } from '@/utils/layoutProvider'
import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'
const langs = ['English', 'Arabic', 'French', 'German', 'Russian']
const LangSwitcher = () => {
  const [open, setOpen] = useState(false)
  const { layout } = useLayout()
  return (
    <OutsideClickHandler onOutsideClick={() => setOpen(false)}>
      <div className="relative">
        <button onClick={() => setOpen(!open)} className={cn('flex size-9 items-center justify-center rounded-full border border-neutral-30 text-xl dark:border-neutral-500', layout == 'horizontal' ? 'bg-neutral-0 dark:bg-neutral-903' : 'bg-neutral-20 dark:bg-neutral-903')}>
          <i className="las la-language"></i>
        </button>
        {open && (
          <div className="absolute w-[150px] z-20 bg-neutral-0 dark:bg-neutral-904 top-full ltr:right-0 shadow-lg rtl:left-0 p-2 rounded-xl">
            <ul className="flex flex-col gap-1">
              {langs.map((lang, index) => (
                <li key={index}>
                  <span className="flex cursor-pointer duration-300 hover:text-primary-300 rounded-md px-4 py-1.5 hover:bg-primary-50">{lang}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </OutsideClickHandler>
  )
}

export default LangSwitcher
