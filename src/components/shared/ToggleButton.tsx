import { cn } from '@/utils/cn'
import React from 'react'
type OptionProps = {
  parentClass?: string
  innerClass?: string
  color?: string
}
const items = [
  {
    title: 'left',
    icon: 'las la-align-left'
  },
  {
    title: 'center',
    icon: 'las la-align-center'
  },
  {
    title: 'right',
    icon: 'las la-align-right'
  },
  {
    title: 'justify',
    icon: 'las la-align-justify'
  }
]
const ToggleButton = ({ innerClass, parentClass, color }: OptionProps) => {
  const [selected, setSelected] = React.useState('center')

  return (
    <div className={cn('inline-flex gap-2 rounded-lg border border-neutral-40 bg-neutral-0 p-2 dark:border-neutral-500 dark:bg-neutral-904', parentClass)}>
      {items.map(({ icon, title }) => (
        <button key={icon} onClick={() => setSelected(title)} className={cn('flex text-2xl size-10 items-center justify-center rounded-lg border duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-500', selected == title ? color || 'bg-neutral-30 dark:bg-neutral-400 border-neutral-40 dark:border-neutral-500' : 'border-neutral-0 dark:border-neutral-904', innerClass)}>
          <i className={cn(icon)}></i>
        </button>
      ))}
    </div>
  )
}

export default ToggleButton
