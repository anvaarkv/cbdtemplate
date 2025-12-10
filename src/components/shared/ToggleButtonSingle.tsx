import { cn } from '@/utils/cn'
import React from 'react'
type OptionProps = {
  parentClass?: string
  disabled?: boolean
}

const ToggleButtonSingle = ({ parentClass, disabled }: OptionProps) => {
  const [selected, setSelected] = React.useState(false)

  return (
    <button onClick={() => setSelected(!selected)} className={cn('size-12 rounded-lg border text-xl disabled:text-neutral-50 ', selected ? 'border-neutral-900 dark:border-neutral-10' : 'border-neutral-60 dark:border-neutral-500', parentClass)} disabled={disabled}>
      <i className="las la-check"></i>
    </button>
  )
}

export default ToggleButtonSingle
