import BreadCrumb from '@/components/shared/BreadCrumb'
import { CountryOption, countryOptions } from '@/components/shared/CountrySelect'
import SingleFile from '@/components/upload/SingleFile'
import { cn } from '@/utils/cn'
import { yupResolver } from '@hookform/resolvers/yup'
import { Slider } from '@mui/material'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import Select, { ClassNamesConfig, MultiValueProps, OptionProps, SingleValueProps, components } from 'react-select'
import * as yup from 'yup'

const schema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email().required(),
  age: yup.number().min(18).required('You must be at least 18 years old'),
  password: yup.string().min(6).max(20).required(),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match'),
  select: yup.object().shape({ label: yup.string().required(), value: yup.string().required() }).nullable().required(),
  multiSelect: yup
    .array()
    .of(yup.object().shape({ label: yup.string().required(), value: yup.string().required() }))
    .nullable()
    .required(),
  singleCountry: yup.object().shape({ label: yup.string().required(), value: yup.string().required(), flagUrl: yup.string().required() }).nullable().required(),
  multiCountry: yup.array().of(yup.object().shape({ label: yup.string().required(), value: yup.string().required(), flagUrl: yup.string().required() }).nullable().required()),
  editor: yup.string().required(),
  img: yup.mixed().nullable(),
  checkbox: yup.boolean().oneOf([true]).required(),
  switch: yup.boolean().required().oneOf([true]),
  radio: yup.string().required(),
  multiCheckbox: yup.array().required(),
  slider: yup.number().min(30).required(),
  range: yup.array().of(yup.number().min(40, 'Minimum value is 40').max(100, 'Maximum value is 100').required()).length(2, 'Range must have exactly two values').required()
})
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
  },
  multiValueLabel(props) {
    return cn('!text-neutral-900 dark:!text-neutral-0')
  },
  singleValue(props) {
    return cn('!text-neutral-100 dark:!text-neutral-50')
  }
}
const FlagOption: React.FC<OptionProps<CountryOption>> = (props) => {
  return (
    <components.Option {...props} className={cn('!flex items-center active:bg-primary-300 gap-2 bg-neutral-0 dark:bg-neutral-904 hover:bg-primary-300/10 focus:!border-none', props.isSelected && '!bg-primary-300')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-6 rounded-full object-cover object-center" />
      {props.data.label}
    </components.Option>
  )
}

const FlagSingleValue: React.FC<SingleValueProps<CountryOption>> = (props) => {
  return (
    <components.SingleValue {...props} className={cn('!flex items-center dark:text-neutral-20 gap-2 !py-1 !rounded-xl')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-6 rounded-full object-cover object-center" />
      {props.data.label}
    </components.SingleValue>
  )
}

const FlagOptionMulti: React.FC<OptionProps<CountryOption>> = (props) => {
  return (
    <components.Option {...props} className={cn('!flex items-center active:bg-primary-300 gap-2 bg-neutral-0 dark:bg-neutral-904 hover:bg-primary-300/10 focus:!border-none', props.isSelected && '!bg-primary-300')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-6 rounded-full shrink-0 object-cover object-center" />
      {props.data.label}
    </components.Option>
  )
}

const FlagValueMulti: React.FC<MultiValueProps<CountryOption>> = (props) => {
  return (
    <components.MultiValue {...props} className={cn('!rounded-lg py-1 !text-xs dark:text-neutral-20 flex gap-1 items-center px-2')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-4 rounded-full shrink-0 object-cover object-center" />

      <components.MultiValueRemove {...props}></components.MultiValueRemove>
    </components.MultiValue>
  )
}
const FormValidation = () => {
  const [debug, setDebug] = useState(false)
  const [showPass1, setShowPass1] = useState(false)
  const [showPass2, setShowPass2] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    reset
  } = useForm({
    resolver: yupResolver(schema)
  })
  type FormData = yup.InferType<typeof schema>
  const onSubmitHandler = (data: FormData) => {
    console.log({ data })
    reset()
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Form Validation" items={['Pages', 'Form Validation']} />

      {/* form validation */}
      <section className="white-box">
        <div>
          <div className="p-3 sm:p-4 md:p-6 xl:p-8 rounded-xl border border-neutral-30 dark:border-neutral-500">
            <div className="flex flex-col gap-4 border-b border-dashed border-primary-50 mb-5 pb-5">
              <h4>Validation Input Field</h4>
              <label htmlFor="switch14" className="switch flex ">
                <input id="switch14" type="checkbox" checked={debug} onChange={(e) => setDebug(e.target.checked)} />
                <span className="inner primary"></span>
                Show Debug
              </label>
            </div>
            <div>
              <form onSubmit={handleSubmit(onSubmitHandler)} className="grid grid-cols-2 gap-6">
                <div className="col-span-2 lg:col-span-1">
                  <div className="form-group mb-6">
                    <div className="form-input">
                      <input type="text" id="full-name" {...register('name')} placeholder="John Doe" />
                      <label htmlFor="full-name">Full Name</label>
                    </div>
                    <p className="mt-1 text-error-300">{errors.name?.message}</p>
                  </div>
                  <div className="form-group mb-6">
                    <div className="form-input">
                      <input type="email" id="email" {...register('email')} placeholder="john@example.com" />
                      <label htmlFor="email">Email Address</label>
                    </div>
                    <p className="mt-1 text-error-300">{errors.email?.message}</p>
                  </div>
                  <div className="form-group mb-6">
                    <div className="form-input">
                      <input type="number" id="age" {...register('age')} placeholder="18" />
                      <label htmlFor="age">Age</label>
                    </div>
                    <p className="mt-1 text-error-300">{errors.age?.message}</p>
                  </div>
                  <div className="form-group mb-6">
                    <div className="form-input">
                      <input type={showPass1 ? 'text' : 'password'} {...register('password')} id="pass2" placeholder="Textfield" />
                      <label htmlFor="pass2">Password</label>
                      <span onClick={() => setShowPass1(!showPass1)} className="absolute rtl:left-5 ltr:right-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                        {showPass1 ? <i className="las la-eye text-2xl"></i> : <i className="las la-eye-slash text-2xl"></i>}
                      </span>
                    </div>
                    <p className="mt-1 text-error-300">{errors.password?.message}</p>
                  </div>
                  <div className="form-group mb-6">
                    <div className="form-input">
                      <input type={showPass2 ? 'text' : 'password'} {...register('confirmPassword')} id="pass2" placeholder="Textfield" />
                      <label htmlFor="pass2">Password</label>
                      <span onClick={() => setShowPass2(!showPass2)} className="absolute rtl:left-5 ltr:right-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                        {showPass2 ? <i className="las la-eye text-2xl"></i> : <i className="las la-eye-slash text-2xl"></i>}
                      </span>
                    </div>
                    <p className="mt-1 text-error-300">{errors.confirmPassword?.message}</p>
                  </div>

                  <div className="mb-6">
                    <Controller
                      name="select"
                      control={control}
                      render={({ field }) => (
                        <Select
                          components={{
                            IndicatorSeparator: () => null
                          }}
                          menuPlacement="auto"
                          {...field}
                          classNames={classes}
                          placeholder="Select Item"
                          options={options}
                        />
                      )}
                      rules={{ required: true }}
                    />
                    <p className="mt-1 text-error-300">{errors.select?.message}</p>
                  </div>

                  <div className="form-group mb-6">
                    <Controller
                      name="multiSelect"
                      control={control}
                      render={({ field }) => (
                        <Select
                          components={{
                            IndicatorSeparator: () => null,
                            DropdownIndicator: () => null
                          }}
                          {...field}
                          placeholder="Select Multiple Items"
                          isMulti={true}
                          menuPlacement="auto"
                          classNames={classes}
                          options={options}
                        />
                      )}
                    />
                    <p className="mt-1 text-error-300">{errors.multiSelect?.message}</p>
                  </div>

                  <div className="mb-6">
                    <Controller
                      name="singleCountry"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          classNames={{
                            control: (state) => {
                              return cn('bg-neutral-0 dark:bg-neutral-904 px-2 xl:py-1 !rounded-xl border-neutral-40 focus:!outline-none dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300')
                            },
                            menu: (state) => {
                              return 'bg-neutral-0 dark:bg-neutral-904'
                            }
                          }}
                          options={countryOptions}
                          placeholder="Select Country"
                          components={{ Option: FlagOption, SingleValue: FlagSingleValue, IndicatorSeparator: () => null }}
                        />
                      )}
                    />
                    <p className="mt-1 text-error-300">{errors.singleCountry?.message}</p>
                  </div>
                  <div className="mb-6">
                    <Controller
                      name="multiCountry"
                      control={control}
                      render={({ field }) => (
                        <Select
                          isMulti
                          classNames={{
                            control: (state) => {
                              return cn('bg-neutral-0 dark:bg-neutral-904 px-2 xl:py-1 !rounded-xl border-neutral-40 focus:!outline-none dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300')
                            },
                            menu: (state) => {
                              return 'bg-neutral-0 dark:bg-neutral-904'
                            },
                            multiValue(props) {
                              return cn('!rounded-xl !bg-neutral-30 dark:!bg-neutral-500 flex gap-1 items-center px-1.5')
                            },
                            multiValueRemove(props) {
                              return cn('!rounded-full !bg-neutral-50 dark:!bg-neutral-700 hover:!bg-neutral-700 duration-300 !size-[18px]  !text-neutral-0')
                            }
                          }}
                          {...field}
                          placeholder="Select Multiple Country"
                          options={countryOptions}
                          components={{ Option: FlagOptionMulti, MultiValue: FlagValueMulti, IndicatorSeparator: () => null }}
                        />
                      )}
                    />
                    <p className="mt-1 text-error-300">{errors.multiCountry?.message}</p>
                  </div>

                  <div className="form-group mb-6">
                    <Controller name="editor" control={control} render={({ field }) => <ReactQuill {...field} />} />
                    <p className="mt-1 text-error-300">{errors.editor?.message}</p>
                  </div>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <div className="form-group mb-6">
                    <Controller name="img" control={control} render={({}) => <SingleFile onUpload={{ ...register('img') }} />} />
                    <p className="mt-1 text-error-300">{errors.img?.message}</p>
                  </div>
                  <div className="form-group mb-6 checkboxes-container">
                    <label htmlFor="checkbox22" className="option !justify-start">
                      <input {...register('checkbox')} type="checkbox" id="checkbox22" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Dashbub Checkbox
                    </label>
                    <p className="mt-1 text-error-300">{errors.checkbox?.message}</p>
                  </div>
                  <div className="form-group mb-6">
                    <label htmlFor="switch15" className="switch">
                      <input id="switch15" {...register('switch')} type="checkbox" />
                      <span className="inner primary"></span>
                      Dashhub Switch
                    </label>
                    <p className="mt-1 text-error-300">{errors.switch?.message}</p>
                  </div>
                  <p className="l-text mb-4 text-neutral-100 font-medium">DashHub Radio Group</p>
                  <div className="form-group flex flex-wrap gap-5">
                    <div className="custom-radio">
                      <input type="radio" id="primary1" {...register('radio')} value="radio 1" />
                      <label htmlFor="primary1" className="primary !text-neutral-700 dark:!text-neutral-20">
                        Radio 1
                      </label>
                    </div>
                    <div className="custom-radio">
                      <input type="radio" id="primary2" {...register('radio')} value="radio 2" />
                      <label htmlFor="primary2" className="primary !text-neutral-700 dark:!text-neutral-20">
                        Radio 2
                      </label>
                    </div>
                    <div className="custom-radio">
                      <input type="radio" id="primary3" {...register('radio')} value="radio 3" />
                      <label htmlFor="primary3" className="primary !text-neutral-700 dark:!text-neutral-20">
                        Radio 3
                      </label>
                    </div>
                  </div>
                  <p className="mt-1 text-error-300 mb-5">{errors.radio?.message}</p>
                  <p className="l-text mb-4 text-neutral-100 font-medium">DashHub Multi Checkbox</p>
                  <div className="form-group mb-6 flex flex-wrap gap-5 checkboxes-container">
                    <label htmlFor="checkbox23" className="option !justify-start">
                      <input {...register('multiCheckbox')} type="checkbox" id="checkbox23" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Checkbox 1
                    </label>
                    <label htmlFor="checkbox24" className="option !justify-start">
                      <input {...register('multiCheckbox')} type="checkbox" id="checkbox24" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Checkbox 2
                    </label>
                    <label htmlFor="checkbox25" className="option !justify-start">
                      <input {...register('multiCheckbox')} type="checkbox" id="checkbox25" aria-checked="true" />
                      <span className="checkbox default"></span>
                      Checkbox 3
                    </label>
                  </div>
                  <p className="mt-1 text-error-300 mb-5">{errors.multiCheckbox?.message}</p>
                  <p className="l-text mb-4 text-neutral-100 font-medium">DashHub Slider</p>
                  <div className="form-group mb-6">
                    <Controller name="slider" control={control} render={({ field }) => <Slider valueLabelDisplay="auto" aria-label="Volume" {...field} />} />
                    <p className="mt-1 text-error-300">{errors.slider?.message}</p>
                  </div>
                  <p className="l-text mb-4 text-neutral-100 font-medium">DashHub Range Slider</p>
                  <div className="form-group mb-10">
                    <Controller name="range" control={control} render={({ field }) => <Slider {...field} defaultValue={[10, 18]} getAriaLabel={() => 'Temperature range'} valueLabelDisplay="auto" />} />
                    <p className="mt-1 text-error-300">{errors.range?.message}</p>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>

          {debug && (
            <div className="w-[300px] fixed z-20 ltr:right-0 rtl:left-0 top-0 overflow-y-auto h-full p-5 bg-neutral-903">
              <h5 className="mb-5 text-primary-300 bb-dashed-n30 !border-neutral-0">Values</h5>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 !text-warning-300">Name :</p>
                  <span className="h-8 text-neutral-20">{watch('name') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Email :</p>
                  <span className="h-8 text-neutral-20">{watch('email') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Age :</p>
                  <span className="h-8 text-neutral-20">{watch('age') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Password :</p>
                  <span className="h-8 text-neutral-20">{watch('password') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Confirm Password :</p>
                  <span className="h-8 text-neutral-20">{watch('confirmPassword') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Select :</p>
                  <span className="h-8 text-neutral-20">{watch('select.value') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Multi Select:</p>
                  {watch('multiSelect') && watch('multiSelect').map((item) => <span className="h-8 text-neutral-20">{item.value} ,</span>)}
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Singe Country :</p>
                  <span className="h-8 text-neutral-20">{watch('singleCountry.value') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Editor:</p>
                  <span className="h-8 text-neutral-20">{watch('editor') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Checkbox :</p>
                  <span className="h-8 text-neutral-20">{watch('checkbox') ? 'checked' : `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Switch :</p>
                  <span className="h-8 text-neutral-20">{watch('switch') ? 'checked' : `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Radio :</p>
                  <span className="h-8 text-neutral-20">{watch('radio') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Slider :</p>
                  <span className="h-8 text-neutral-20">{watch('slider') || `" "`}</span>
                </div>
                <div>
                  <p className="mb-2 !text-warning-300">Range Slider :</p>
                  <span className="h-8 text-neutral-20">{watch('range') || `" "`}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default FormValidation
