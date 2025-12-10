import { useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'
import { Link } from 'react-router-dom'

const ProfileDropdown = () => {
  const [open, setOpen] = useState(false)
  return (
    <OutsideClickHandler onOutsideClick={() => setOpen(false)}>
      <div className="relative shrink-0">
        <div onClick={() => setOpen(!open)} className="size-9 cursor-pointer">
          <img src="/images/users/user-s-4.png" className="rounded-full" alt="profile img" />
        </div>
        {open && (
          <div className="absolute top-full z-20 rounded-md bg-neutral-0 shadow-[0px_6px_30px_0px_rgba(0,0,0,0.08)] duration-300 dark:bg-neutral-904 ltr:right-0 ltr:origin-top-right rtl:left-0 rtl:origin-top-left">
            <div className="flex flex-col items-center border-b border-neutral-30 p-3 text-center dark:border-neutral-500 lg:p-4">
              <img src="/images/users/user-s-4.png" width="60" height="60" className="rounded-full" alt="profile img" />
              <h6 className="h6 mt-2">William James</h6>
              <span className="text-sm">james@mail.com</span>
            </div>
            <ul className="flex w-[250px] flex-col p-4">
              <li>
                <Link to="/user-profile" className="flex items-center gap-2 rounded-md px-2 py-1.5 duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                  <span>
                    <i className="las la-user mt-0.5 text-xl"></i>
                  </span>
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/chat" className="flex items-center gap-2 rounded-md px-2 py-1.5 duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                  <span>
                    <i className="las la-envelope mt-0.5 text-xl"></i>
                  </span>
                  Messages
                </Link>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 rounded-md px-2 py-1.5 duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                  <span>
                    <i className="las la-life-ring mt-0.5 text-xl"></i>
                  </span>
                  Help
                </a>
              </li>
              <li>
                <Link to="/user-account" className="flex items-center gap-2 rounded-md px-2 py-1.5 duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                  <span>
                    <i className="las la-cog mt-0.5 text-xl"></i>
                  </span>
                  Settings
                </Link>
              </li>
              <li>
                <Link to="/login" className="flex items-center gap-2 rounded-md px-2 py-1.5 duration-300 hover:bg-primary-300/10 hover:text-primary-300">
                  <span>
                    <i className="las la-sign-out-alt mt-0.5 text-xl"></i>
                  </span>
                  Logout
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </OutsideClickHandler>
  )
}

export default ProfileDropdown
