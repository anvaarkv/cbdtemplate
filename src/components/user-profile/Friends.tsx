import React, { useState } from 'react'
import CustomSelect from '../shared/CustomSelect'
import Pagination from '../shared/Pagination'

interface Friend {
  id: number
  name: string
  avatar: string
  designation: string
  following: boolean
}

const friendList: Friend[] = [
  { id: 1, name: 'Devon Lane', avatar: '/images/avatar/avatar-big-1.png', designation: 'Software Engineer', following: true },
  { id: 2, name: 'Ralph Stewart', avatar: '/images/avatar/avatar-big-2.png', designation: 'Product Manager', following: false },
  { id: 3, name: 'Emily Rodriguez', avatar: '/images/avatar/avatar-big-3.png', designation: 'UI/UX Designer', following: true },
  { id: 4, name: 'Michael Johnson', avatar: '/images/avatar/avatar-big-4.png', designation: 'Data Analyst', following: false },
  { id: 5, name: 'Sarah Thompson', avatar: '/images/avatar/avatar-big-5.png', designation: 'Project Manager', following: true },
  { id: 6, name: 'David Wilson', avatar: '/images/avatar/avatar-big-1.png', designation: 'Front-end Developer', following: false },
  { id: 7, name: 'Jessica Anderson', avatar: '/images/avatar/avatar-big-2.png', designation: 'Marketing Specialist', following: true },
  { id: 8, name: 'Christopher Martinez', avatar: '/images/avatar/avatar-big-3.png', designation: 'Business Analyst', following: false },
  { id: 9, name: 'Ashley Davis', avatar: '/images/avatar/avatar-big-4.png', designation: 'Quality Assurance', following: true },
  { id: 10, name: 'Matthew Taylor', avatar: '/images/avatar/avatar-big-5.png', designation: 'DevOps Engineer', following: false },
  { id: 11, name: 'Brittany Clark', avatar: '/images/avatar/avatar-big-1.png', designation: 'Full-stack Developer', following: true },
  { id: 12, name: 'Joshua Lewis', avatar: '/images/avatar/avatar-big-2.png', designation: 'Content Writer', following: false },
  { id: 13, name: 'Amanda Lee', avatar: '/images/avatar/avatar-big-3.png', designation: 'Graphic Designer', following: true },
  { id: 14, name: 'Brandon Walker', avatar: '/images/avatar/avatar-big-4.png', designation: 'Sales Representative', following: false },
  { id: 15, name: 'Stephanie Hall', avatar: '/images/avatar/avatar-big-5.png', designation: 'HR Manager', following: true },
  { id: 16, name: 'Kevin Young', avatar: '/images/avatar/avatar-big-1.png', designation: 'Customer Support', following: false },
  { id: 17, name: 'Melissa Allen', avatar: '/images/avatar/avatar-big-2.png', designation: 'Financial Analyst', following: true },
  { id: 18, name: 'Brian King', avatar: '/images/avatar/avatar-big-3.png', designation: 'Network Administrator', following: false },
  { id: 19, name: 'Kimberly Wright', avatar: '/images/avatar/avatar-big-4.png', designation: 'Social Media Manager', following: true },
  { id: 20, name: 'Andrew Green', avatar: '/images/avatar/avatar-big-5.png', designation: 'Database Administrator', following: false },
  { id: 21, name: 'Lauren Hill', avatar: '/images/avatar/avatar-big-1.png', designation: 'Web Developer', following: true },
  { id: 22, name: 'Ryan Scott', avatar: '/images/avatar/avatar-big-2.png', designation: 'SEO Specialist', following: false },
  { id: 23, name: 'Megan Baker', avatar: '/images/avatar/avatar-big-3.png', designation: 'Digital Marketer', following: true },
  { id: 24, name: 'Jacob Carter', avatar: '/images/avatar/avatar-big-4.png', designation: 'Technical Writer', following: false }
]

const Friends: React.FC = () => {
  const [friends, setFriends] = useState<Friend[]>(friendList)
  const [sort, setSort] = useState<string>('all')

  const filteredFriends = friends.filter((friend) => {
    if (sort === 'all') return true
    if (sort === 'following') return friend.following
    if (sort === 'not-following') return !friend.following
    return true
  })

  return (
    <div className="col-span-12">
      <div className="white-box overflow-x-hidden">
        <div className="flex justify-between items-center bb-dashed-n30">
          <h5>Friends</h5>
          <div className="flex items-center gap-3">
            <span>Sort By : </span>
            <CustomSelect
              options={[
                { label: 'All', value: 'all' },
                { label: 'Following', value: 'following' },
                { label: 'Not Following', value: 'not-following' }
              ]}
            />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4 xxl:gap-6 bb-dashed-n30">
          {filteredFriends.map((friend) => (
            <div key={friend.id} className="n20-box xxl:p-10 col-span-12 md:col-span-6 xxl:col-span-4 xxxl:col-span-3 relative">
              <button className="absolute top-6 right-6">
                <i className="las la-ellipsis-v"></i>
              </button>
              <div className="flex flex-col items-center text-center">
                <div className="size-20 rounded-full relative mb-6">
                  <img src={friend.avatar} width="80" className="rounded-full" alt="" />
                  <span className="size-5 f-center text-neutral-0 bg-primary-300 border border-neutral-0 dark:border-neutral-904 rounded-full absolute bottom-0 right-0">
                    <i className="las la-check"></i>
                  </span>
                </div>
                <h5 className="mb-2">{friend.name}</h5>
                <p className="mb-4 xl:mb-6 text-sm">{friend.designation}</p>
                <ul className="flex gap-4">
                  <li>
                    <a className="size-7 lg:size-9 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-7 lg:size-9 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-7 lg:size-9 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a className="size-7 lg:size-9 f-center text-lg lg:text-2xl rounded-full border border-primary-300 text-primary-300 hover:text-neutral-0 duration-300 hover:bg-primary-300" href="#">
                      <i className="lab la-pinterest"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          ))}
        </div>
        <Pagination />
      </div>
    </div>
  )
}

export default Friends
