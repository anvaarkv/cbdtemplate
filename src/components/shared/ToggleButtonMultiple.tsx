import { cn } from '@/utils/cn'
import React from 'react'
type OptionProps = {
  parentClass?: string
  innerClass?: string
}
type Item = { title: string; icon: string }
const items: Item[] = [
  {
    title: 'left',
    icon: 'las la-align-left text-2xl'
  },
  {
    title: 'center',
    icon: 'las la-align-center text-2xl'
  },
  {
    title: 'right',
    icon: 'las la-align-right text-2xl'
  },
  {
    title: 'justify',
    icon: 'las la-align-justify text-2xl'
  }
]
const ToggleButtonMultiple = ({ innerClass, parentClass }: OptionProps) => {
  const [selected, setSelected] = React.useState([{ title: 'left', icon: 'las la-align-left text-2xl' }])
  const handleSelect = (item: Item) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i != item))
    } else {
      setSelected([...selected, item])
    }
  }
  const isSelected = (item: Item) => {
    return selected.some((i) => i.title === item.title)
  }
  return (
    <div className={cn('inline-flex gap-2 rounded-lg border border-neutral-40 bg-neutral-0 p-2 dark:border-neutral-500 dark:bg-neutral-904', parentClass)}>
      {items.map((item) => (
        <button key={item.title} onClick={() => handleSelect(item)} className={cn('flex size-10 items-center justify-center rounded-lg border duration-300 hover:bg-neutral-30 dark:hover:bg-neutral-500', isSelected(item) ? 'bg-neutral-30 dark:bg-neutral-400 border-neutral-40 dark:border-neutral-500' : 'border-neutral-0 dark:border-neutral-904', innerClass)}>
          <i className={cn('text-xl', item.icon)}></i>
        </button>
      ))}
    </div>
  )
}

export default ToggleButtonMultiple
