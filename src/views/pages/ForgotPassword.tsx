import { Link } from 'react-router-dom'

const ForgotPassword = () => {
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
            <h3 className="mb-4 xl:mb-6">Forgot your password?</h3>
            <p className="mb-7 xl:mb-10">Please enter the email address associated with your account and We will email you a link to reset your password.</p>
            <form>
              <div className="form-input mb-7 xxl:mb-10">
                <input type="text" id="activated" className="!rounded-full" placeholder="Textfield" />
                <label htmlFor="activated">Email Address</label>
              </div>

              <div className="flex gap-4 xxl:gap-6">
                <button className="btn-primary w-full">Send Request</button>
                <Link className="btn-primary-outlined w-full" to="/login">
                  Return to sign in
                </Link>
              </div>
            </form>
          </div>
          <div className="col-span-12 lg:col-span-6 xxl:col-start-7 flex justify-center">
            <div className="size-72 sm:size-[450px] xxl:size-[636px] rounded-full bg-neutral-30 dark:bg-neutral-700 flex items-center justify-center">
              <img src="/images/forgot-password-1.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ForgotPassword
