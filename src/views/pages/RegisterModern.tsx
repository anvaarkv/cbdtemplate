import Logo from '@/components/shared/Logo'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const RegisterModern = () => {
  const [showPass, setShowPass] = useState(false)
  return (
    <main className="relative max-h-screen min-h-screen bg-neutral-0 dark:bg-neutral-904">
      <div className="flex text-neutral-700 dark:text-neutral-20 h-screen">
        <div className="max-w-xl xxl:max-w-2xl xxxl:max-w-3xl max-lg:mx-auto w-full max-lg:flex max-lg:justify-center max-lg:items-center max-lg:h-full shrink-0 py-10 lg:px-20 xxl:px-24">
          <div className="w-full max-lg:rounded-xl max-sm:p-4 max-lg:p-8 max-lg:shadow-[rgba(100,100,111,0.2)_0px_7px_29px_0px] max-lg:w-[94%]">
            <div className="mb-14 lg:mb-28">
              <Logo />
            </div>
            <h3 className="mb-4 xl:mb-6">Let's Get Started!</h3>
            <p className="mb-7 xl:mb-10">Please Enter your Email Address to Start your Online Application</p>
            <form className="grid grid-cols-2 gap-4 xxl:gap-6">
              <div className="col-span-1">
                <div className="form-input">
                  <input type="text" id="fname" className="!rounded-full" placeholder="Textfield" />
                  <label htmlFor="fname">Frist name</label>
                </div>
              </div>
              <div className="col-span-1">
                <div className="form-input">
                  <input type="text" id="lname" className="!rounded-full" placeholder="Textfield" />
                  <label htmlFor="lname">Last name</label>
                </div>
              </div>
              <div className="col-span-2">
                <div className="form-input">
                  <input type="text" id="activated" className="!rounded-full" placeholder="Textfield" />
                  <label htmlFor="activated">Email Address</label>
                </div>
              </div>
              <div className="col-span-2">
                <div className="form-input rounded-3xl">
                  <input type={showPass ? 'text' : 'password'} id="pass2" className="!rounded-full" placeholder="Textfield" />
                  <label htmlFor="pass2">Password</label>
                  <span onClick={() => setShowPass(!showPass)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                    {showPass ? <i className="las la-eye text-xl"></i> : <i className="las la-eye-slash text-xl"></i>}
                  </span>
                </div>
              </div>
              <div className="col-span-2">
                <p className="mb-7 xl:mb-10">
                  Already have an account?{' '}
                  <Link to="/login" className="font-semibold text-primary-300">
                    Login
                  </Link>
                </p>
                <button className="btn-primary w-full">Create Account</button>
              </div>
            </form>
            <Link to="/" className="inline-flex items-center font-semibold gap-2 mt-6 xl:mt-10">
              {' '}
              <i className="las la-arrow-left text-xl"></i> Back to Home
            </Link>
          </div>
        </div>
        <div className="max-lg:hidden w-full">
          <img src="/images/sign-up-modern.png" className="w-full object-cover h-screen" alt="" />
        </div>
      </div>
    </main>
  )
}

export default RegisterModern
