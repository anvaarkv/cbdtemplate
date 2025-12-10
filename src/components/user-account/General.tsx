import CountrySelect from '../shared/CountrySelect'
import CustomSelect from '../shared/CustomSelect'

const General = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6 lg:divide-x divide-dashed divide-neutral-30 dark:divide-neutral-500">
      <div className="col-span-12 lg:col-span-4 xxl:col-span-3">
        <div className="flex flex-col items-center relative mt-4 xl:mt-6">
          <form action="#" id="avatar-upload" className="mb-6">
            <div className="size-40 group rounded-full flex items-center relative justify-center cursor-pointer clickable-avatar bg-neutral-20 dark:bg-neutral-903 border-4 border-neutral-30 dark:border-neutral-500">
              <img src="/images/avatar/avatar-big-3.png" width="200" alt="" />
              <div className="flex flex-col duration-300 opacity-0 group-hover:opacity-100 items-center justify-center text-neutral-20 text-center avatar-img absolute z-[2] bg-opacity-30 bg-neutral-903 rounded-full w-full h-full">
                <i className="las la-camera text-3xl"></i>
                <p className="text-neutral-0">Upload Photo</p>
              </div>
            </div>
          </form>
          <p className="mb-6 text-center mx-auto max-w-[250px]">Allowed file types *.webp, *.jpeg, *.jpg, *.png, max size of 5 Mb</p>

          <div className="flex justify-center">
            <button className="btn-error-soft dark:bg-error-50 text-error-500">Delete Account</button>
          </div>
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
                <input type="text" id="name" value="Elenor Pena" placeholder="Enter Name..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="email" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Your Email
                </label>
                <input type="email" id="email" value="example@gmail.com" placeholder="Enter Email..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="number" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Your Number
                </label>
                <input type="text" id="number" value="(307) 555-0133" placeholder="Enter Number..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <CountrySelect />
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="state" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  State/Region
                </label>
                <input type="text" id="state" value="California" placeholder="Enter state..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="city" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  City
                </label>
                <input type="text" id="city" value="Los Angeles" placeholder="Enter City..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="address" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Address
                </label>
                <input type="text" id="address" value="Los Angeles" placeholder="Enter Address..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="zip" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Zip Code
                </label>
                <input type="text" id="zip" value="90210" placeholder="Enter Zip..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="company" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Company
                </label>
                <input type="text" id="company" value="Google" placeholder="Enter Company..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="relative flex items-center gap-4 rounded-xl border border-neutral-40 w-full px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="role" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Role
                </label>
                <input type="text" id="role" value="Admin" placeholder="Enter Role..." className="w-full s-text bg-transparent py-2.5 xl:py-3.5" />
              </div>
            </div>
            <div className="col-span-2">
              <CustomSelect
                controlClassName="xl:!py-1.5"
                options={[
                  { label: 'Active', value: 'active' },
                  { label: 'Inactive', value: 'inactive' }
                ]}
              />
            </div>
          </div>

          <div className="flex gap-4 xxl:gap-6 items-center grow w-full mb-6">
            <label htmlFor="switch" className="switch flex justify-center">
              <input id="switch" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
            <div>
              <p className="l-text font-medium mb-2">Public Profile</p>
              <p className="s-text">Make your profile public</p>
            </div>
          </div>

          <div className="flex gap-4 xxl:gap-6">
            <button className="btn-primary">Save Changes</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default General
