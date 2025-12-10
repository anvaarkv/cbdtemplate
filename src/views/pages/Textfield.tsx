import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import Select, { ClassNamesConfig } from 'react-select'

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
  }
}
const classesFilled: ClassNamesConfig = {
  control: (state) => {
    return cn('!bg-neutral-20 xl:py-1 xl:px-2 dark:!bg-neutral-903 !rounded-xl !border-none', state.isFocused && '!shadow-none')
  },
  option: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10', state.isSelected && '!bg-primary-300 hover:!bg-primary-300 !text-neutral-0')
  },
  menu: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904')
  }
}
const classesStandard: ClassNamesConfig = {
  valueContainer: (state) => {
    return '!px-0'
  },
  control: (state) => {
    return cn('bg-transparent xl:py-1 !px-0 !rounded-none !border-b !border-t-0 !border-r-0 !border-l-0 border-neutral-40  dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none')
  },
  option: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10', state.isSelected && '!bg-primary-300 hover:!bg-primary-300 !text-neutral-0')
  },
  menu: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904')
  }
}
const tabs = ['outlined', 'filled', 'standard']

const TextField = () => {
  const [activeTab, setActiveTab] = useState('outlined')
  const [showPass, setShowPass] = useState(false)

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Textfield" items={['Pages', 'Textfield']} />

      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-xl sm:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {tabs.map((tab) => (
              <button onClick={() => setActiveTab(tab)} className={cn('rounded-full px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5', activeTab == tab ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903')}>
                {tab}
              </button>
            ))}
          </div>
          {/* //   <!-- date --> */}
          {activeTab == 'outlined' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">General</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input">
                      <input type="text" id="desktop" placeholder="Textfield" />
                      <label htmlFor="desktop">Inactive</label>
                    </div>
                    <div className="form-input">
                      <input type="text" id="activated" value="Activated" placeholder="Textfield" />
                      <label htmlFor="activated">Active</label>
                    </div>
                    <div className="form-input">
                      <input type="password" id="password" placeholder="Textfield" />
                      <label htmlFor="password">Password</label>
                    </div>
                    <div className="form-input border-neutral-50 dark:border-neutral-400">
                      <input type="text" id="disabled" className="text-neutral-50 dark:text-neutral-400" value="Hello World" placeholder="Textfield" disabled />
                      <label htmlFor="disabled" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Type --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Type</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input">
                      <input type={showPass ? 'text' : 'password'} id="pass2" placeholder="Textfield" />
                      <label htmlFor="pass2">Password</label>
                      <span onClick={() => setShowPass(!showPass)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                        {showPass ? <i className="las la-eye text-2xl"></i> : <i className="las la-eye-slash text-2xl"></i>}
                      </span>
                    </div>
                    <div className="form-input">
                      <input type="text" id="number" value="20" placeholder="Textfield" />
                      <label htmlFor="number">Number</label>
                    </div>
                    <div className="form-input">
                      <input type="search" id="search" placeholder="Textfield" />
                      <label htmlFor="search">Search</label>
                    </div>
                    <div className="form-input border-neutral-50 dark:border-neutral-400">
                      <input type="text" id="disabled_two" className="text-neutral-50 dark:text-neutral-400" value="Hello World" placeholder="Textfield" disabled />
                      <label htmlFor="disabled_two" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Select --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Select</h4>
                  <Select
                    components={{
                      IndicatorSeparator: () => null
                    }}
                    menuPlacement="auto"
                    classNames={classes}
                    options={options}
                  />
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                  <div className="mt-6 rounded-xl border border-neutral-30 rtl:pl-6 ltr:pr-6 dark:border-neutral-500">
                    <select name="default" id="default" className="w-full rounded-xl border-none bg-neutral-0 px-6 py-3 focus:border-none focus:outline-none dark:bg-neutral-904">
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="JPY">JPY</option>
                      <option value="CAD">CAD</option>
                      <option value="CNR">CNR</option>
                      <option value="INR">INR</option>
                      <option value="RUB">RUB</option>
                    </select>
                  </div>
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                </div>

                {/* <!-- Multiline --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Multiline</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input">
                      <textarea id="multiline1" style={{ resize: 'none' }} placeholder="Textfield" readOnly>
                        Controlled
                      </textarea>
                      <label htmlFor="multiline1">Inactive</label>
                    </div>
                    <div className="form-input">
                      <textarea id="multiline2" style={{ resize: 'none' }} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline2">Multiline Placeholder</label>
                    </div>
                    <div className="form-input">
                      <textarea id="multiline3" rows={4} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline3" className="textarea">
                        Multiline
                      </label>
                    </div>
                  </div>
                  <p className="mt-2 text-xs">Please type your data</p>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Icon &amp; Adornments</h4>
                  <div className="flex flex-col gap-6">
                    <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Activated
                      </label>
                      <i className="las la-user text-2xl"></i>
                      <input type="text" placeholder="Input" className="w-full bg-transparent py-3 lg:py-4" />
                    </div>
                    <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Activated
                      </label>
                      <span className="font-medium">Coin</span>
                      <input type="text" placeholder="Input" className="w-full bg-transparent py-3 lg:py-4" />
                    </div>
                    <div className="relative flex items-center gap-4 rounded-xl border border-neutral-50 px-4 dark:border-neutral-400 lg:px-6">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 text-neutral-50 dark:text-neutral-400 px-2 text-xs dark:bg-neutral-904">
                        Inactive
                      </label>
                      <span className="text-lg font-medium text-neutral-80">$</span>
                      <input type="text" placeholder="Input" className="w-full bg-transparent py-3 lg:py-4" disabled />
                    </div>
                  </div>
                </div>

                {/* <!-- With caption --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Caption</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input">
                      <input type="text" id="desktoptwo" placeholder="Textfield" />
                      <label htmlFor="desktoptwo">Activated</label>
                    </div>
                    <div className="form-input">
                      <input type="text" className="text-neutral-50 dark:text-neutral-400" id="desktopthree" placeholder="Textfield" value="Inactive" disabled />
                      <label className="text-neutral-50 dark:text-neutral-400" htmlFor="desktopthree">
                        Inactive
                      </label>
                    </div>
                    <div>
                      <div className="form-input">
                        <input type="text" id="warning" value="Warning" className="!border-warning-300" placeholder="Textfield" />
                        <label htmlFor="warning" className="text-warning-300">
                          Warning
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-warning-300">Your text not perfect</p>
                    </div>
                    <div>
                      <div className="form-input">
                        <input type="text" id="error" value="Error" className="!border-error-300" placeholder="Textfield" />
                        <label htmlFor="error" className="text-error-300">
                          Error
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-error-300">Incorrect Input</p>
                    </div>
                  </div>
                </div>
                {/* <!-- Sizes --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Sizes</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input">
                      <input type="text" id="size1" className="!py-2 px-4 text-sm" placeholder="Textfield" value="Small" />
                      <label htmlFor="size1" className="text-sm">
                        Size
                      </label>
                    </div>
                    <div className="form-input">
                      <input type="text" id="size2" value="Normal" placeholder="Textfield" />
                      <label htmlFor="size2">Size</label>
                    </div>
                    <div className="form-input">
                      <input type="text" className="md:text-lg xl:!py-6" id="size3" value="Big" placeholder="Textfield" />
                      <label htmlFor="size3">Size</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab == 'filled' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">General</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-filled">
                      <input type="text" id="desktop11" placeholder="Textfield" />
                      <label htmlFor="desktop11">
                        Activated <span className="text-error-300">*</span>{' '}
                      </label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" id="activated11" value="Activated" placeholder="Textfield" />
                      <label htmlFor="activated11">
                        Activated <span className="text-error-300">*</span>{' '}
                      </label>
                    </div>
                    <div className="form-input-filled">
                      <input type="password" id="password11" placeholder="Textfield" />
                      <label htmlFor="password11">Password</label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" id="disabled11" value="Hello World" className="text-neutral-50 dark:text-neutral-400" placeholder="Textfield" disabled />
                      <label htmlFor="disabled11" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Type --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Type</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-filled">
                      <input type={showPass ? 'text' : 'password'} id="pass3" placeholder="Textfield" />
                      <label htmlFor="pass3">Password</label>
                      <span onClick={() => setShowPass(!showPass)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                        {showPass ? <i className="las la-eye text-2xl"></i> : <i className="las la-eye-slash text-2xl"></i>}
                      </span>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" id="number-filled" value="20" placeholder="Textfield" />
                      <label htmlFor="number-filled">Number</label>
                    </div>
                    <div className="form-input-filled">
                      <input type="search" id="search-filled" placeholder="Textfield" />
                      <label htmlFor="search-filled">Search</label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" id="disabled12" value="Hello World" className="text-neutral-50 dark:text-neutral-400" placeholder="Textfield" disabled />
                      <label htmlFor="disabled12" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Select --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Select</h4>
                  <Select
                    components={{
                      IndicatorSeparator: () => null
                    }}
                    menuPlacement="auto"
                    classNames={classesFilled}
                    options={options}
                  />
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                  <div className="mt-6 rounded-xl bg-neutral-20 pr-6 dark:bg-neutral-903">
                    <select name="default" id="default-filled" className="w-full rounded-xl border-none bg-neutral-20 px-6 py-3 focus:border-none focus:outline-none dark:bg-neutral-903">
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="JPY">JPY</option>
                      <option value="CAD">CAD</option>
                      <option value="CNR">CNR</option>
                      <option value="INR">INR</option>
                      <option value="RUB">RUB</option>
                    </select>
                  </div>
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                </div>

                {/* <!-- Multiline --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Multiline</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-filled">
                      <textarea id="multiline4" style={{ resize: 'none' }} placeholder="Textfield" readOnly>
                        Controlled
                      </textarea>
                      <label htmlFor="multiline4">Inactive</label>
                    </div>
                    <div className="form-input-filled">
                      <textarea id="multiline5" style={{ resize: 'none' }} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline5">Multiline Placeholder</label>
                    </div>
                    <div className="form-input-filled">
                      <textarea id="multiline6" rows={4} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline6" className="textarea">
                        Multiline
                      </label>
                    </div>
                  </div>
                  <p className="mt-2 text-xs">Please type your data</p>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Icon &amp; Adornments</h4>
                  <div className="flex flex-col gap-6">
                    <div className="relative flex flex-col rounded-xl bg-neutral-20 px-4 py-2 dark:bg-neutral-903 lg:px-6">
                      <label htmlFor="input" className="text-xs">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                      <div className="flex items-center gap-2">
                        <i className="las la-user text-2xl"></i>
                        <input type="text" placeholder="Input" className="w-full bg-transparent" />
                      </div>
                    </div>
                    <div className="relative flex flex-col rounded-xl bg-neutral-20 px-4 py-2 dark:bg-neutral-903 lg:px-6">
                      <label htmlFor="input" className="text-xs">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Coin</span>
                        <input type="text" placeholder="Input" className="w-full bg-transparent" />
                      </div>
                    </div>
                    <div className="relative flex flex-col rounded-xl bg-neutral-20 px-4 py-2 dark:bg-neutral-903 lg:px-6">
                      <label htmlFor="input" className="text-xs text-neutral-50 dark:text-neutral-400">
                        Inactive
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-medium text-neutral-50 dark:text-neutral-400">$</span>
                        <input type="text" placeholder="Input" className="w-full bg-transparent" disabled />
                      </div>
                    </div>
                  </div>
                </div>
                {/* <!-- With caption --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Caption</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-filled">
                      <input type="text" id="caption-filled-1" placeholder="Textfield" />
                      <label htmlFor="caption-filled-1">Activated</label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" className="text-neutral-50 dark:text-neutral-400" id="desktopthree-filled" placeholder="Textfield" value="Inactive" disabled />
                      <label htmlFor="desktopthree-filled" className="text-neutral-50 dark:text-neutral-400">
                        Inactive
                      </label>
                    </div>
                    <div>
                      <div className="form-input-filled">
                        <input type="text" id="warning-filled" value="Warning" className="!bg-warning-300/10" placeholder="Textfield" />
                        <label htmlFor="warning-filled" className="text-warning-300">
                          Warning
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-warning-300">Your text not perfect</p>
                    </div>
                    <div>
                      <div className="form-input-filled">
                        <input type="text" id="error-filled" value="Error" className="!bg-error-300/10" placeholder="Textfield" />
                        <label htmlFor="error-filled" className="text-error-300">
                          Error
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-error-300">Incorrect entry</p>
                    </div>
                  </div>
                </div>
                {/* <!-- Sizes --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Sizes</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-filled">
                      <input type="text" id="size1-filled" className="px-4 !pb-1 pt-2 text-sm" placeholder="Textfield" value="Small" />
                      <label htmlFor="size1-filled" className="text-sm">
                        Size
                      </label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" id="size2-filled" value="Normal" placeholder="Textfield" />
                      <label htmlFor="size2-filled">Size</label>
                    </div>
                    <div className="form-input-filled">
                      <input type="text" className="md:text-lg xl:!py-6" id="size3-filled" value="Big" placeholder="Textfield" />
                      <label htmlFor="size3-filled">Size</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab == 'standard' && (
            <div className="col-span-12 grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">General</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-standard">
                      <input type="text" id="desktop-standard" placeholder="Textfield" />
                      <label htmlFor="desktop-standard">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" id="activated-standard" value="Activated" placeholder="Textfield" />
                      <label htmlFor="activated-standard">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                    </div>
                    <div className="form-input-standard">
                      <input type="password" id="password-standard" placeholder="Textfield" />
                      <label htmlFor="password-standard">Password</label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" id="disabled-standard" className="text-neutral-50 dark:text-neutral-400" value="Hello World" placeholder="Textfield" disabled />
                      <label htmlFor="disabled-standard" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Type --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Type</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-standard">
                      <input type={showPass ? 'text' : 'password'} id="pass-standard" placeholder="Textfield" />
                      <label htmlFor="pass-standard">Password</label>
                      <span onClick={() => setShowPass(!showPass)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                        {showPass ? <i className="las la-eye text-2xl"></i> : <i className="las la-eye-slash text-2xl"></i>}
                      </span>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" id="number-standard" value="20" placeholder="Textfield" />
                      <label htmlFor="number-standard">Number</label>
                    </div>
                    <div className="form-input-standard">
                      <input type="search" id="search-standard" placeholder="Textfield" />
                      <label htmlFor="search-standard">Search</label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" id="disabled-standard-two" className="text-neutral-50 dark:text-neutral-400" value="Hello World" placeholder="Textfield" disabled />
                      <label htmlFor="disabled-standard-two" className="text-neutral-50 dark:text-neutral-400">
                        Disabled
                      </label>
                    </div>
                  </div>
                </div>

                {/* <!-- Select --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Select</h4>
                  <Select
                    components={{
                      IndicatorSeparator: () => null
                    }}
                    menuPlacement="auto"
                    classNames={classesStandard}
                    options={options}
                  />
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                  <div className="mt-6 border-b border-neutral-40 dark:border-neutral-500">
                    <select name="default" id="standard" className="w-full rounded-xl border-none bg-neutral-0 py-3 focus:border-none focus:outline-none dark:bg-neutral-904">
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="JPY">JPY</option>
                      <option value="CAD">CAD</option>
                      <option value="CNR">CNR</option>
                      <option value="INR">INR</option>
                      <option value="RUB">RUB</option>
                    </select>
                  </div>
                  <p className="mt-2 text-xs">Please Select Your Currency</p>
                </div>

                {/* <!-- Multiline --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Multiline</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-standard">
                      <textarea id="multiline1-standard1" style={{ resize: 'none' }} placeholder="Textfield" readOnly>
                        Controlled
                      </textarea>
                      <label htmlFor="multiline1-standard1">Inactive</label>
                    </div>
                    <div className="form-input-standard">
                      <textarea id="multiline-standard2" style={{ resize: 'none' }} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline-standard2">Multiline Placeholder</label>
                    </div>
                    <div className="form-input-standard">
                      <textarea id="multiline-standard3" rows={4} placeholder="Textfield"></textarea>
                      <label htmlFor="multiline-standard3" className="textarea">
                        Multiline
                      </label>
                    </div>
                  </div>
                  <p className="mt-2 text-xs">Please type your data</p>
                </div>
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:gap-6">
                {/* <!-- Basic --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Icon &amp; Adornments</h4>
                  <div className="flex flex-col gap-6">
                    <div className="relative flex items-center gap-4 border-b border-neutral-40 dark:border-neutral-500">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 text-xs dark:bg-neutral-904">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                      <i className="las la-user text-2xl"></i>
                      <input type="text" placeholder="Input" className="w-full bg-transparent py-3 lg:py-4" />
                    </div>
                    <div className="relative flex items-center gap-4 border-b border-neutral-40 dark:border-neutral-500">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 text-xs dark:bg-neutral-904">
                        Activated<span className="text-error-300">*</span>{' '}
                      </label>
                      <span className="font-medium">Coin</span>
                      <input type="text" placeholder="Input" className="w-full bg-transparent py-3 lg:py-4" />
                    </div>
                    <div className="relative flex items-center gap-4 border-b border-neutral-40 dark:border-neutral-500">
                      <label htmlFor="input" className="absolute -top-2 bg-neutral-0 text-xs text-neutral-50 dark:text-neutral-400 dark:bg-neutral-904">
                        Inactive
                      </label>
                      <span className="text-lg font-medium text-neutral-80">$</span>
                      <input type="text" placeholder="Input" className="w-full bg-transparent text-neutral-50 dark:text-neutral-400 py-3 lg:py-4" disabled />
                    </div>
                  </div>
                </div>
                {/* <!-- With caption --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">With Caption</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-standard">
                      <input type="text" id="desktop4" placeholder="Textfield" />
                      <label htmlFor="desktop4">Activated</label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" className="text-neutral-50 dark:text-neutral-400" id="desktop5" placeholder="Textfield" value="Inactive" disabled />
                      <label htmlFor="desktop5" className="text-neutral-50 dark:text-neutral-400">
                        Inactive
                      </label>
                    </div>
                    <div>
                      <div className="form-input-standard">
                        <input type="text" id="warning-standard" value="Warning" className="!border-warning-300" placeholder="Textfield" />
                        <label htmlFor="warning-standard" className="text-warning-300">
                          Warning
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-warning-300">Your text not perfect</p>
                    </div>
                    <div>
                      <div className="form-input-standard">
                        <input type="text" id="error-standard" value="Error" className="!border-error-300" placeholder="Textfield" />
                        <label htmlFor="error-standard" className="text-error-300">
                          Error
                        </label>
                      </div>
                      <p className="mt-2 text-xs text-error-300">Incorrect Input</p>
                    </div>
                  </div>
                </div>
                {/* <!-- Sizes --> */}
                <div className="white-box">
                  <h4 className="bb-dashed-n30">Sizes</h4>
                  <div className="flex flex-col gap-6">
                    <div className="form-input-standard">
                      <input type="text" id="size1-standard" className="!py-2 text-sm" placeholder="Textfield" value="Small" />
                      <label htmlFor="size1-standard" className="text-sm">
                        Size
                      </label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" id="size2-standard" value="Normal" placeholder="Textfield" />
                      <label htmlFor="size2-standard">Size</label>
                    </div>
                    <div className="form-input-standard">
                      <input type="text" className="md:text-lg xl:!py-6" id="size3-standard" value="Big" placeholder="Textfield" />
                      <label htmlFor="size3-standard">Size</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default TextField
