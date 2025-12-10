import { useState } from 'react'
import OTPInput from 'react-otp-input'
import { Link } from 'react-router-dom'

const Verify = () => {
  const [otp, setOtp] = useState('')
  return (
    <main className="relative min-h-screen overflow-x-hidden flex items-center justify-center bg-neutral-0 dark:bg-neutral-904 py-12">
      <div className="h-screen absolute inset-0 overflow-hidden">
        <div className="absolute -top-8 -left-8 lg:-top-32 lg:-left-40 size-40 lg:size-[340px] rounded-full bg-secondary-300 opacity-[0.2] blur-[100px]"></div>
        <div className="absolute -top-8 -right-8 lg:-top-32 lg:-right-40 size-40 lg:size-[340px] rounded-full bg-error-300 opacity-[0.2] blur-[100px]"></div>
        <div className="absolute -right-8 -bottom-8 lg:-right-40 lg:-bottom-28 size-40 lg:size-[340px] rounded-full bg-info-300 opacity-[0.15] blur-[100px]"></div>
        <div className="absolute -left-8 -bottom-8 lg:-left-40 lg:-bottom-28 size-40 lg:size-[340px] rounded-full bg-warning-300 opacity-[0.15] blur-[100px]"></div>
      </div>

      <div className="container overflow-y-auto">
        <div className="grid grid-cols-12 gap-4 xxl:gap-6 items-center relative z-[4] text-neutral-700 dark:text-neutral-20">
          <div className="col-span-12 lg:col-span-6 xxl:col-span-5">
            <h3 className="mb-4 xl:mb-6">Please check your email!</h3>
            <p className="mb-7 xl:mb-10">We've sent a 6-digit confirmation email to your email.Please enter the code in below box to verify your email.</p>
            <form className="grid grid-cols-1 gap-4 xxl:gap-6">
              <div className="col-span-1">
                <div className="form-input">
                  <input type="text" id="activated" className="!rounded-full" placeholder="Email" />
                  <label htmlFor="activated">Email Address</label>
                </div>
              </div>
              <div className="col-span-1 xxl:mb-4">
                <OTPInput value={otp} containerStyle="m-auto flex justify-between text-center" inputStyle="bg-neutral-0 dark:bg-neutral-904 !w-16 h-14 rounded-3xl border border-neutral-30 text-center !block dark:border-neutral-500 focus:border-primary-300 focus:border-2" onChange={setOtp} numInputs={6} renderSeparator={<span>-</span>} renderInput={(props) => <input {...props} />} />
              </div>

              <div className="col-span-1">
                <div className="flex gap-4 xxl:gap-6 mb-7 xl:mb-10">
                  <button className="btn-primary w-full">Verify</button>
                  <Link to="/login" className="btn-primary-outlined w-full">
                    Return to sign in
                  </Link>
                </div>
                <p>
                  Don't have a code? <button className="font-semibold text-primary-300">Resend Code</button>
                </p>
              </div>
            </form>
          </div>
          <div className="col-span-12 lg:col-span-6 xxl:col-start-7 flex justify-center">
            <div className="size-72 sm:size-[450px] xxl:size-[636px] rounded-full bg-neutral-30 dark:bg-neutral-700 flex items-center justify-center">
              <img src="/images/verify-email-1.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Verify
