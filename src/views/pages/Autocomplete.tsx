import BreadCrumb from '@/components/shared/BreadCrumb'
import CheckboxSelect from '@/components/shared/CheckboxSelect'
import CountrySelect from '@/components/shared/CountrySelect'
import CountrySelectMulti from '@/components/shared/CountrySelectMulti'
import CustomSelect from '@/components/shared/CustomSelect'
import { cn } from '@/utils/cn'
import { ClassNamesConfig } from 'react-select'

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
    return cn('!rounded-xl !bg-primary-100 flex gap-1 items-center px-1.5')
  },
  multiValueRemove(props) {
    return cn('!rounded-full !bg-primary-200 hover:!bg-primary-300 duration-300 !size-[18px]  !text-neutral-0')
  }
}
const Autocomplete = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Autocomplete" items={['Pages', 'Autocomplete']} />
      <section className="white-box">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* <!-- combo box --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Single Item</h4>
            <CustomSelect options={options} />
          </div>

          <div className="n20-box">
            <h4 className="bb-dashed-n40">Multiple Items</h4>
            <div className="flex flex-col gap-6">
              <CustomSelect options={options} isMulti={true} />
            </div>
          </div>

          {/* <!-- country select --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Country Select</h4>
            <div className="flex flex-col gap-6">
              <CountrySelect />
              <CountrySelectMulti />
            </div>
          </div>

          <div className="n20-box">
            <h4 className="bb-dashed-n40">Checkboxes</h4>
            <CheckboxSelect />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Autocomplete
