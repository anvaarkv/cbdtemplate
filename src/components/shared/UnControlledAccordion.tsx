import { cn } from '@/utils/cn'
import React from 'react'
import AnimateHeight from 'react-animate-height'
type props = {
  que: string
  ans: string
  opened?: boolean
}
const UnControlledAccordion = ({ que, ans, opened }: props) => {
  const [open, setOpen] = React.useState(opened || false)
  return (
    <div className="cursor-pointer group bg-neutral-0 dark:bg-neutral-904 rounded-xl">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full p-3 sm:p-4 md:p-5 xl:px-8 text-left select-none">
        <span className="l-text font-medium">{que}</span>
        <span className={cn('shrink-0 size-6 lg:size-9 rounded-full flex items-center justify-center text-xl text-neutral-0 font-medium duration-300', open ? 'bg-error-300 rotate-180' : 'bg-primary-300')}>{open ? <i className="las la-minus"></i> : <i className="las la-plus"></i>}</span>
      </button>
      <AnimateHeight duration={300} height={open ? 'auto' : 0}>
        <div className="px-4 md:px-5 xl:px-8 pb-3">
          <p className="border-t border-dashed border-neutral-40 dark:border-neutral-500 py-4">{ans}</p>
        </div>
      </AnimateHeight>
    </div>
  )
}

export default UnControlledAccordion
