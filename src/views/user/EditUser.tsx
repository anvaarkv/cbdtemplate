import BreadCrumb from '@/components/shared/BreadCrumb'
import CountrySelect from '@/components/shared/CountrySelect'
import CustomSelect from '@/components/shared/CustomSelect'
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const EditUser = () => {
  const defaultImage = '/images/avatar/avatar-big-1.png'
  const [myFiles, setMyFiles] = useState<any>([])

  const onDrop = useCallback(
    (acceptedFiles: any) => {
      setMyFiles([...myFiles, ...acceptedFiles])
    },
    [myFiles]
  )

  const { getRootProps, getInputProps } = useDropzone({ onDrop })

  const files = myFiles.map((file: any) => (
    <div className="dz-preview dz-file-preview flex relative justify-center bg-neutral-20 dark:bg-neutral-903 items-center p-2 rounded-full">
      <div className="size-40 rounded-full flex items-center justify-center cursor-pointer  clickable-avatar  bg-neutral-20 dark:bg-neutral-903 border-4 border-neutral-0 dark:border-neutral-904">
        <img className="size-40 object-cover object-center rounded-full" src={file instanceof File ? URL.createObjectURL(file) : file} alt="" />
      </div>
    </div>
  ))
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Edit User" items={['User', 'Edit']} />

      <div className="white-box">
        <h4 className="bb-dashed-n30">Create a new user</h4>
        <div className="grid grid-cols-12 gap-4 lg:gap-6 lg:divide-x rtl:divide-x-reverse divide-neutral-30 divide-dashed dark:divide-neutral-500">
          <div className="col-span-12 lg:col-span-4 xxl:col-span-3">
            <div className="flex flex-col items-center">
              {myFiles.length > 0 ? (
                files
              ) : (
                <form {...getRootProps()} action="#" id="avatar-upload">
                  <div className="size-40 rounded-full flex items-center justify-center cursor-pointer clickable-avatar bg-neutral-20 dark:bg-neutral-903 border-4 border-neutral-0 dark:border-neutral-904">
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center justify-center avatar-img">
                      <i className="las la-camera text-3xl text-neutral-100"></i>
                      <p>Upload Photo</p>
                    </div>
                  </div>
                </form>
              )}
              <p className="text-center text-neutral-100 mt-6">
                Allowed *.jpeg, *.jpg, *.png, *.gif <br />
                max size of 3 Mb
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 xxl:col-span-9">
            <div className="lg:px-4 xl:px-6">
              <div className="grid grid-cols-2 gap-4 xxl:gap-6 my-6">
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="name" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Full Name
                    </label>
                    <input type="text" id="name" defaultValue={'John Doe'} placeholder="Enter Name..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="email" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Your Email
                    </label>
                    <input type="email" id="email" defaultValue={'john@doe.com'} placeholder="Enter Email..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="number" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Your Number
                    </label>
                    <input type="number" id="number" defaultValue={'1234567890'} placeholder="Enter Number..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <CountrySelect className="xl:!py-1.5" defaultValue={{ value: 'us', label: 'United States', flagUrl: 'https://flagcdn.com/us.svg' }} />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="state" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      State/Region
                    </label>
                    <input type="text" id="state" defaultValue={'California'} placeholder="Enter state..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="city" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      City
                    </label>
                    <input type="text" id="city" defaultValue={'Los Angeles'} placeholder="Enter City..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="address" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Address
                    </label>
                    <input type="text" id="address" defaultValue={'1234 Main St'} placeholder="Enter Address..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="zip" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Zip Code
                    </label>
                    <input type="text" id="zip" defaultValue={'90001'} placeholder="Enter Zip..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="company" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Company
                    </label>
                    <input type="text" id="company" defaultValue={'Google'} placeholder="Enter Company..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                    <label htmlFor="role" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                      Role
                    </label>
                    <input type="text" id="role" defaultValue={'Software Engineer'} placeholder="Enter Role..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
                  </div>
                </div>
                <div className="col-span-2">
                  <CustomSelect
                    controlClassName="xl:!py-1.5"
                    options={[
                      { label: 'Active', value: 'active' },
                      { label: 'Inactive', value: 'inactive' }
                    ]}
                    defaultValue={{ label: 'Active', value: 'active' }}
                  />
                </div>
              </div>
              <div className="flex gap-4 xxl:gap-6 items-center mb-4 lg:mb-6 max-w-xl">
                <label htmlFor="switch" className="switch flex justify-center">
                  <input id="switch" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
                <div>
                  <p className="l-text font-medium mb-2">Email Verified</p>
                  <p className="s-text">Disabling this will automatically send the user a verification email</p>
                </div>
              </div>
              <div className="flex gap-4 xxl:gap-6">
                <button className="btn-primary">Create User</button>
                <button className="btn-primary-outlined">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditUser
