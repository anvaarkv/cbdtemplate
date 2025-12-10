import { cn } from '@/utils/cn'
import React from 'react'
import AnimateHeight from 'react-animate-height'
interface AccordionItem {
  id: number
  que: string
  ans: string
}

interface AccordionProps {
  items: AccordionItem[]
}
const FaqList = ({ items }: AccordionProps) => {
  const [open, setOpen] = React.useState<number | null>(items[0].id)
  return (
    <div className="relative w-full mx-auto overflow-hidden text-sm font-normal flex flex-col gap-4 lg:gap-6">
      {items.map(({ id, ans, que }) => (
        <div key={id} className="cursor-pointer group bg-neutral-0 dark:bg-neutral-904 rounded-xl">
          <button onClick={() => (id == open ? setOpen(null) : setOpen(id))} className="flex items-center justify-between w-full p-3 sm:p-4 md:p-5 xl:px-8 text-left select-none">
            <span className="l-text font-medium max-sm:hidden">{que}</span>
            <span className={cn('shrink-0 size-6 lg:size-9 rounded-full flex items-center justify-center text-xl text-neutral-0 font-medium duration-300', open == id ? 'bg-error-300 rotate-180' : 'bg-primary-300')}>{open == id ? <i className="las la-minus"></i> : <i className="las la-plus"></i>}</span>
          </button>
          <AnimateHeight duration={300} height={open == id ? 'auto' : 0}>
            <div className="px-4 md:px-5 xl:px-8 pb-3">
              <p className="border-t border-dashed border-neutral-40 dark:border-neutral-500 py-4">{ans}</p>
            </div>
          </AnimateHeight>
        </div>
      ))}
    </div>
  )
}

export default FaqList
