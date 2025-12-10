import BreadCrumb from '@/components/shared/BreadCrumb'
import Followers from '@/components/user-profile/Followers'
import Friends from '@/components/user-profile/Friends'
import Gallery from '@/components/user-profile/Gallery'
import Profile from '@/components/user-profile/Profile'
import { useState } from 'react'

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('Profile')
  const tabs = [
    {
      id: 1,
      title: 'Profile',
      component: <Profile />
    },
    {
      id: 2,
      title: 'Followers',
      component: <Followers />
    },
    {
      id: 3,
      title: 'Friends',
      component: <Friends />
    },
    {
      id: 4,
      title: 'Gallery',
      component: <Gallery />
    }
  ]
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <BreadCrumb items={['User', 'Profile']} title="User Profile" />

      <div className="rounded-xl col-span-12 bg-neutral-0 dark:bg-neutral-904">
        <div className="rounded-t-xl h-[160px] md:h-[200px] xl:h-[260px]">
          <img src="/images/user-profile-cover.png" className="w-full h-full object-cover rounded-t-xl" alt="" />
        </div>
        <div className="border-b border-dashed border-neutral-30 dark:border-neutral-500">
          <div className="p-3 md:p-4 xl:p-6 xxl:p-8 flex justify-between gap-4 flex-wrap items-center">
            <div className="flex items-center gap-4 xxl:gap-6">
              <img src="/images/users/user-m-1.png" width="120" className="rounded-full -mt-[70px] border-2 border-neutral-0 dark:border-neutral-500" alt="profile img" />
              <div>
                <h5 className="h5 mb-2 font-semibold">William James</h5>
                <span className="text-sm">UI/UX Designer</span>
              </div>
            </div>
            <div className="flex gap-4 lg:gap-6">
              <button className="btn-primary">
                <i className="las la-plus-circle"></i>
                Follow
              </button>
              <button className="btn-primary-outlined">
                <i className="lab la-facebook-messenger"></i>
                Message
              </button>
            </div>
          </div>
        </div>
        <div className="p-3 md:p-6 xxl:p-8">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-xl md:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {tabs.map(({ id, title }) => (
              <button key={id} onClick={() => setActiveTab(title)} className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == title ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}>
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
      {tabs.map(({ component, title }) => (activeTab == title ? component : null))}
    </div>
  )
}

export default UserProfile
