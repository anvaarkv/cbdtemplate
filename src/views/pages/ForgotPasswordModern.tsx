import Customizer from '@/components/Customizer'
import Logo from '@/components/shared/Logo'
import { useLayout } from '@/utils/layoutProvider'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const ForgotPasswordModern = () => {
  const { isDark, changeTheme } = useLayout()
  const [isOpen, setIsOpen] = useState(false)
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-neutral-20 dark:bg-neutral-903 text-neutral-700 dark:text-neutral-20">
      <div className="h-screen absolute inset-0 overflow-hidden">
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
      <div className="container flex justify-center items-center pt-10 xl:pt-16 xxl:pt-24">
        <div className="relative z-[4] bg-neutral-0 dark:bg-neutral-904 rounded-xl shadow-custom-1 p-5 md:p-8 lg:p-10 xxl:p-[60px] text-center max-w-[636px] mx-auto">
          <div>
            <div className="flex justify-center mb-6 xl:mb-9">
              <img src="/images/lock.png" alt="" />
            </div>
            <h3 className="mb-4">Forgot your password?</h3>
            <p className="mb-6 xl:mb-8">Please enter the email address associated with your account and We will email you a link to reset your password.</p>
            <form className="grid grid-cols-1 gap-4 xxl:gap-6">
              <div className="col-span-1">
                <div className="form-input">
                  <input type="text" id="activated" className="!rounded-full" placeholder="Email" />
                  <label htmlFor="activated">Email Address</label>
                </div>
              </div>

              <div className="col-span-1">
                <button className="btn-primary w-full">Send Request</button>
                <Link className="font-semibold flex items-center gap-2 mt-4 xl:mt-6 justify-center" to="/login">
                  {' '}
                  <i className="las la-arrow-left text-xl"></i> Return to sign in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Customizer setShowCustomizer={setIsOpen} isCustomizerOpen={isOpen} />
    </main>
  )
}

export default ForgotPasswordModern
