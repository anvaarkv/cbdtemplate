import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Pagination from '@/components/shared/Pagination'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const userList = [
  {
    id: 1,
    name: 'Devon Lane',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Software Engineer',
    cover: '/images/carousel/thumb-1.png'
  },
  {
    id: 2,
    name: 'George Washington',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'UI/UX Designer',
    cover: '/images/carousel/thumb-2.png'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Product Manager',
    cover: '/images/carousel/thumb-3.png'
  },
  {
    id: 4,
    name: 'Michael Johnson',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Data Analyst',
    cover: '/images/carousel/thumb-4.png'
  },
  {
    id: 5,
    name: 'Sarah Thompson',
    avatar: '/images/avatar/avatar-big-5.png',
    designation: 'Project Manager',
    cover: '/images/carousel/thumb-2.png'
  },
  {
    id: 6,
    name: 'David Wilson',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Front-end Developer',
    cover: '/images/carousel/thumb-1.png'
  },
  {
    id: 7,
    name: 'Jessica Anderson',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'Marketing Specialist',
    cover: '/images/carousel/thumb-3.png'
  },
  {
    id: 8,
    name: 'Christopher Martinez',
    avatar: '/images/avatar/avatar-big-3.png',
    designation: 'Business Analyst',
    cover: '/images/carousel/thumb-4.png'
  },
  {
    id: 9,
    name: 'Ashley Davis',
    avatar: '/images/avatar/avatar-big-4.png',
    designation: 'Quality Assurance',
    cover: '/images/carousel/thumb-2.png'
  },
  {
    id: 10,
    name: 'Sarah Thompson',
    avatar: '/images/avatar/avatar-big-5.png',
    designation: 'Project Manager',
    cover: '/images/carousel/thumb-3.png'
  },
  {
    id: 11,
    name: 'David Wilson',
    avatar: '/images/avatar/avatar-big-1.png',
    designation: 'Front-end Developer',
    cover: '/images/carousel/thumb-1.png'
  },
  {
    id: 12,
    name: 'Jessica Anderson',
    avatar: '/images/avatar/avatar-big-2.png',
    designation: 'Marketing Specialist',
    cover: '/images/carousel/thumb-4.png'
  }
]

const UserCard = () => {
  const [users, setUsers] = useState(userList)

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="User Card" items={['User', 'Cards']} />

      <div className="white-box">
        <div className="flex flex-wrap gap-4 justify-between items-center bb-dashed-n30">
          <h4>User Cards</h4>
          <div className="flex items-center flex-wrap gap-4">
            <Link to="/create-user" className="btn-primary">
              <i className="las la-plus-circle text-sm"></i> New User
            </Link>
            <div className="flex items-center gap-3">
              <span>Sort By : </span>

              <CustomSelect
                options={[
                  { label: 'All', value: 'all' },
                  { label: 'New', value: 'new' },
                  { label: 'Old', value: 'old' }
                ]}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4 xxl:gap-6">
          {users.map((user) => (
            <div key={user.id} className="col-span-12 md:col-span-6 rounded-xl xxl:col-span-4 xxxl:col-span-3 bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500">
              <img src={user.cover} className="w-full rounded-t-xl object-cover object-center h-40" alt="" />
              <div className="flex gap-4 justify-between items-center px-4 xxl:px-6">
                <div className="flex items-center gap-4">
                  <div className="size-12 xxl:size-[60px] rounded-full relative mb-5 bg-neutral-20 dark:bg-neutral-903 mt-5 xxl:mt-6">
                    <img src={user.avatar} width="60" className="rounded-full" alt="" />
                    <span className="size-5 f-center text-neutral-0 bg-primary-300 border border-neutral-0 dark:border-neutral-904 rounded-full absolute bottom-1 right-0 text-xs">
                      <i className="las la-check"></i>
                    </span>
                  </div>
                  <div>
                    <h6 className="mb-1">{user.name}</h6>
                    <p className="text-xs">{user.designation}</p>
                  </div>
                </div>
                <div className="relative group">
                  <button className="size-9 text-lg group-hover:text-neutral-500 group-hover:border-warning-300 group-hover:bg-warning-300 duration-300 text-primary-300 bg-neutral-0 dark:bg-neutral-904 f-center rounded-full border border-neutral-30 dark:border-neutral-500">
                    <i className="las la-plus"></i>
                  </button>
                  <ul className="flex gap-4 flex-col absolute bottom-[130%] left-1/2 -translate-x-1/2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300">
                    <li>
                      <a className="size-7 lg:size-9 f-center text-lg lg:text-xl rounded-full text-primary-300 hover:text-neutral-0 duration-300 bg-neutral-0 dark:bg-neutral-904 hover:bg-primary-300" href="#">
                        <i className="lab la-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a className="size-7 lg:size-9 f-center text-lg lg:text-xl rounded-full text-primary-300 hover:text-neutral-0 duration-300 bg-neutral-0 dark:bg-neutral-904 hover:bg-primary-300" href="#">
                        <i className="lab la-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a className="size-7 lg:size-9 f-center text-lg lg:text-xl rounded-full text-primary-300 hover:text-neutral-0 duration-300 bg-neutral-0 dark:bg-neutral-904 hover:bg-primary-300" href="#">
                        <i className="lab la-instagram"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pb-4 xxl:pb-6 grid grid-cols-3 divide-x divide-dashed divide-neutral-40 dark:divide-neutral-500 text-center">
                <div className="px-3 xxl:px-5">
                  <p className="s-text mb-1">Followers</p>
                  <h5>245k</h5>
                </div>
                <div className="px-3 xxl:px-5">
                  <p className="s-text mb-1">Followers</p>
                  <h5>309k</h5>
                </div>
                <div className="px-3 xxl:px-5">
                  <p className="s-text mb-1">Followers</p>
                  <h5>438k</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Pagination />
      </div>
    </div>
  )
}

export default UserCard
