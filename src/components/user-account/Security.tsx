import { useState } from 'react'

const Security = () => {
  return (
    <form className="flex flex-col gap-4 xxl:gap-6">
      <PasswordField placeholder="Enter Current Password" />
      <PasswordField placeholder="Enter New Password" />
      <PasswordField placeholder="Confirm New Password" />

      <div className="flex gap-4">
        <button className="btn-primary">Save Changes</button>
        <button className="btn-primary-outlined">Cancel</button>
      </div>
    </form>
  )
}

export default Security

const PasswordField = ({ placeholder }: { placeholder: string }) => {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <div className="rounded-full border border-neutral-30 dark:border-neutral-500 py-2 xl:py-3 px-5 xl:px-6 flex justify-between gap-2">
      <input placeholder={placeholder} className="w-full grow bg-transparent text-neutral-100" type={showPassword ? 'text' : 'password'} />
      <span className="text-xl cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? <i className="las la-eye"></i> : <i className="las la-eye-slash"></i>}
      </span>
    </div>
  )
}
