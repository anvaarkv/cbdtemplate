import Customizer from '@/components/Customizer'
import Logo from '@/components/shared/Logo'
import { useLayout } from '@/utils/layoutProvider'
import { useState } from 'react'
import OTPInput from 'react-otp-input'
import { Link } from 'react-router-dom'

const NewPasswordModern = () => {
  const [showPassword1, setShowPassword1] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)
  const [otp, setOtp] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, changeTheme } = useLayout()
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-neutral-20 dark:bg-neutral-903 text-neutral-700 dark:text-neutral-20 pb-14">
      <div className="h-full absolute inset-0 overflow-hidden">
        <div className="absolute -top-8 -left-8 lg:-top-32 lg:-left-40 size-40 lg:size-[440px] rounded-full bg-secondary-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -top-8 -right-8 lg:-top-32 lg:-right-40 size-40 lg:size-[440px] rounded-full bg-error-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -right-8 -bottom-8 lg:-right-40 lg:-bottom-28 size-40 lg:size-[440px] rounded-full bg-info-300 opacity-[0.4] blur-[250px]"></div>
        <div className="absolute -left-8 -bottom-8 lg:-left-40 lg:-bottom-28 size-40 lg:size-[440px] rounded-full bg-warning-300 opacity-[0.4] blur-[250px]"></div>
      </div>
      <div className="max-w-[1700px] mx-auto pt-6 xl:pt-10 flex justify-between items-center relative z-10">
        <Logo />
        <div className="flex items-center gap-4 xxl:gap-6">
          {isDark ? (
            <button onClick={() => changeTheme('light')} className="flex size-10 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-2xl dark:border-neutral-500 dark:bg-neutral-700 xxl:size-12">
              <i className="las la-sun"></i>
            </button>
          ) : (
            <button onClick={() => changeTheme('dark')} className="flex size-10 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-2xl dark:border-neutral-500 dark:bg-neutral-700 xxl:size-12">
              <i className="las la-moon"></i>
            </button>
          )}
          <button onClick={() => setIsOpen(true)} className="flex animate-spin-slow size-10 items-center justify-center rounded-full border border-neutral-30 bg-neutral-0 text-2xl dark:border-neutral-500 dark:bg-neutral-700 xxl:size-12">
            <i className="las la-cog"></i>
          </button>
        </div>
      </div>
      <div className="container flex justify-center items-center">
        <div className="relative z-[4] bg-neutral-0 dark:bg-neutral-904 rounded-xl shadow-custom-1 p-5 md:p-8 lg:p-10 xxl:p-[60px] text-center max-w-[636px] mx-auto">
          <div>
            <div className="flex justify-center mb-6 xl:mb-9">
              <img src="./assets/images/paper-plane.png" alt="" />
            </div>
            <h3 className="mb-4">Request sent successfully!</h3>
            <p className="mb-7 xl:mb-10">We've sent a 6-digit confirmation email to your email. Please enter the code in below box to verify your email.</p>
            <form className="grid grid-cols-1 gap-4 xxl:gap-6">
              <form className="grid grid-cols-1 gap-4 xxl:gap-6">
                <div className="col-span-1">
                  <div className="form-input">
                    <input type="text" id="email" className="!rounded-full" placeholder="Email" />
                    <label htmlFor="email">Email Address</label>
                  </div>
                </div>
                <div className="col-span-1">
                  <OTPInput value={otp} containerStyle="m-auto flex justify-between text-center" inputStyle="bg-neutral-0 dark:bg-neutral-904 !w-16 h-14 rounded-3xl border border-neutral-30 text-center !block dark:border-neutral-500 focus:border-primary-300 focus:border-2" onChange={setOtp} numInputs={6} renderSeparator={<span>-</span>} renderInput={(props) => <input {...props} />} />
                </div>
                <div className="col-span-1">
                  <div className="form-input">
                    <input type={showPassword1 ? 'text' : 'password'} id="pass1" className="!rounded-full" placeholder="Password" />
                    <label htmlFor="pass1">Password</label>
                    <span onClick={() => setShowPassword1(!showPassword1)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                      {showPassword1 ? <i className="las la-eye text-xl"></i> : <i className="las la-eye-slash text-xl"></i>}
                    </span>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="form-input">
                    <input type={showPassword2 ? 'text' : 'password'} id="pass2" className="!rounded-full" placeholder="confirm password" />
                    <label htmlFor="pass2">Confirm Password</label>
                    <span onClick={() => setShowPassword2(!showPassword2)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                      {showPassword2 ? <i className="las la-eye text-xl"></i> : <i className="las la-eye-slash text-xl"></i>}
                    </span>
                  </div>
                </div>

                <div className="col-span-1 mt-4">
                  <button className="btn-primary w-full">Update Password</button>
                  <p>
                    Don't have a code? <button className="font-semibold text-primary-300 mt-4 xl:mt-6 text-center mb-7 xl:mb-10">Resend Code</button>
                  </p>
                  <Link to="/login-modern" className="flex items-center gap-2 justify-center font-semibold">
                    <i className="las la-arrow-left text-xl"></i> Return to sign in
                  </Link>
                </div>
              </form>
            </form>
          </div>
        </div>
      </div>
      <Customizer isCustomizerOpen={isOpen} setShowCustomizer={setIsOpen} />
    </main>
  )
}

export default NewPasswordModern
