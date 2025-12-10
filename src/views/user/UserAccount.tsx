import BreadCrumb from '@/components/shared/BreadCrumb'
import Billilng from '@/components/user-account/Billilng'
import General from '@/components/user-account/General'
import Notification from '@/components/user-account/Notification'
import Security from '@/components/user-account/Security'
import SocialLinks from '@/components/user-account/SocialLinks'
import { useState } from 'react'

const UserAccount = () => {
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    {
      id: 1,
      title: 'general',
      component: <General />
    },
    {
      id: 2,
      title: 'billing',
      component: <Billilng />
    },
    {
      id: 3,
      title: 'security',
      component: <Security />
    },
    {
      id: 4,
      title: 'notifications',
      component: <Notification />
    },
    {
      id: 5,
      title: 'social links',
      component: <SocialLinks />
    }
  ]
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="User Account" items={['User', 'Account']} />

      <div className="white-box">
        <h4 className="bb-dashed-n30">User Account</h4>
        <div className="bb-dashed-n30">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-xl md:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            {tabs.map((tab) => (
              <button onClick={() => setActiveTab(tab.title)} key={tab.id} className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab == tab.title ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}>
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {tabs.map((tab) => tab.title == activeTab && tab.component)}
      </div>
    </div>
  )
}

export default UserAccount
