import { useState } from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  const [showPass, setShowPass] = useState(false)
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
          </div>
          <div className="col-span-12 lg:col-span-6 xxl:col-start-7 flex justify-center">
            <div className="size-72 sm:size-[450px] xxl:size-[636px] rounded-full bg-neutral-30 dark:bg-neutral-700 flex items-center justify-center">
              <img src="/images/sign-up-1.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Register
