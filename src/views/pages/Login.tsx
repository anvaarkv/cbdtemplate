import { useState } from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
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
            <h3 className="mb-4 xl:mb-6">Welcome Back!</h3>
            <p className="mb-7 xl:mb-10">Sign in to your account and join us</p>
            <form>
              <div className="form-input mb-4 xl:mb-6">
                <input type="text" id="email" className="!rounded-full" placeholder="Enter Email" required />
                <label htmlFor="email">Email Address</label>
              </div>
              <div className="form-input rounded-3xl">
                <input type={showPass ? 'text' : 'password'} id="pass2" className="!rounded-full" placeholder="Textfield" />
                <label htmlFor="pass2">Password</label>
                <span onClick={() => setShowPass(!showPass)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                  {showPass ? <i className="las la-eye text-xl"></i> : <i className="las la-eye-slash text-xl"></i>}
                </span>
              </div>
              <div className="flex justify-end mt-2 mb-5">
                <Link to="/forgot-password" className="text-secondary-300">
                  Forgot Password
                </Link>
              </div>
              <p className="mb-7 xl:mb-10">
                Don't have an account?{' '}
                <Link to="/sign-up" className="font-semibold text-primary-300">
                  Signup
                </Link>
              </p>
              <button className="btn-primary w-full">Login</button>
            </form>
          </div>
          <div className="col-span-12 lg:col-span-6 xxl:col-start-7 flex justify-center">
            <div className="size-72 sm:size-[450px] xxl:size-[636px] rounded-full bg-neutral-30 dark:bg-neutral-700 flex items-center justify-center">
              <img src="/images/login-1.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login
