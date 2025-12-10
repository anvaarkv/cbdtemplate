import { cn } from '@/utils/cn'
import { useState } from 'react'
import Select, { ActionMeta, ClassNamesConfig, MultiValue, SingleValue } from 'react-select'

type Option = {
  value: string
  label: string
}
type SelectProps = {
  options: Option[]
  placeholder?: string
  isMulti?: boolean
  controlClassName?: string
  defaultValue?: SingleValue<Option> | MultiValue<Option>
  onChange?: (newValue: SingleValue<Option> | MultiValue<Option>, actionMeta: ActionMeta<Option>) => void
}

const CustomSelect = ({ options, placeholder, onChange, isMulti = false, controlClassName, defaultValue }: SelectProps) => {
  const [selectedOption, setSelectedOption] = useState<null | SingleValue<Option> | MultiValue<Option>>(defaultValue || null)

  const handleChange = (newValue: SingleValue<Option> | MultiValue<Option>, actionMeta: ActionMeta<Option>) => {
    setSelectedOption(newValue)
    if (onChange) {
      onChange(newValue, actionMeta)
    }
  }
  const classes: ClassNamesConfig<Option, boolean> = {
    control: (state) => {
      return cn('bg-neutral-0 xl:py-0.5 xl:px-1.5 dark:bg-neutral-904 dark:text-neutral-0 text-sm !rounded-xl border-neutral-30  dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300', controlClassName)
    },
    singleValue: (state) => {
      return cn('dark:text-neutral-0')
    },
    option: (state) => {
      return cn('bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10', state.isSelected && '!bg-primary-300 hover:!bg-primary-300 !text-neutral-0')
    },
    menu: (state) => {
      return cn('bg-neutral-0 dark:bg-neutral-904 !z-[99] min-w-max relative')
    },
    multiValue(props) {
      return cn('!rounded-xl !bg-primary-50 flex gap-1 items-center px-1.5')
    },
    multiValueLabel(props) {
      return cn('!text-neutral-900 dark:!text-neutral-0')
    },
    multiValueRemove(props) {
      return cn('!rounded-full !bg-primary-200 hover:!bg-primary-300 duration-300 !size-4 !p-0.5 !text-neutral-0')
    }
  }
  return (
    <Select
      components={{
        IndicatorSeparator: () => null
      }}
      menuPlacement="auto"
      isMulti={isMulti}
      onChange={handleChange}
      placeholder={placeholder}
      value={selectedOption}
      classNames={classes}
      options={options}
      defaultValue={defaultValue}
    />
  )
}

export default CustomSelect
