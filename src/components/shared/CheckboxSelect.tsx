import { cn } from '@/utils/cn'
import Select, { ClassNamesConfig, components, OptionProps } from 'react-select'
const options = [
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry' },
  { value: 'vanilla', label: 'Vanilla' },
  { value: 'mint', label: 'Mint' },
  { value: 'caramel', label: 'Caramel' },
  { value: 'coffee', label: 'Coffee' },
  { value: 'banana', label: 'Banana' },
  { value: 'lemon', label: 'Lemon' },
  { value: 'coconut', label: 'Coconut' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'pistachio', label: 'Pistachio' }
]

const classes: ClassNamesConfig = {
  control: (state) => {
    return cn('bg-neutral-0 xl:py-1 xl:px-2 dark:bg-neutral-904 !rounded-xl border-neutral-40  dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300')
  },
  option: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10', state.isSelected && '!bg-primary-300 hover:!bg-primary-300 !text-neutral-0')
  },
  menu: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904')
  },
  multiValue(props) {
    return cn('!rounded-xl !bg-neutral-30 dark:!bg-neutral-500 flex dark:text-neutral-20 gap-1 items-center px-1.5')
  },
  multiValueRemove(props) {
    return cn('!rounded-full !bg-neutral-80 hover:!bg-neutral-903 duration-300 !size-[18px]  !text-neutral-0')
  },
  multiValueLabel(props) {
    return cn('dark:text-neutral-0')
  }
}
const CheckboxOption = (props: OptionProps) => (
  <components.Option {...props} className="!flex items-center gap-2">
    <label htmlFor={props.label} className="option">
      <input type="checkbox" id={props.label} aria-checked="true" checked={props.isSelected} />
      <span className="checkbox"></span>
      <span>{props.label}</span>
    </label>
  </components.Option>
)

const CheckboxSelect = () => {
  return <Select isMulti classNames={classes} hideSelectedOptions={false} options={options} components={{ Option: CheckboxOption, IndicatorSeparator: () => null }} />
}

export default CheckboxSelect
