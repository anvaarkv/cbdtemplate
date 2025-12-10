import React, { useState } from 'react'
import CustomSelect from '../shared/CustomSelect'
import Pagination from '../shared/Pagination'

interface Follower {
  id: number
  name: string
  avatar: string
  location: string
  following: boolean
}
const follwerList = [
  { id: 1, name: 'Devon Lane', avatar: '/images/avatar/avatar-big-1.png', location: 'New York', following: true },
  { id: 2, name: 'Emily Rodriguez', avatar: '/images/avatar/avatar-big-2.png', location: 'Monaston', following: false },
  { id: 3, name: 'Emma Johnson', avatar: '/images/avatar/avatar-big-3.png', location: 'Los Angeles', following: true },
  { id: 4, name: 'Michael Johnson', avatar: '/images/avatar/avatar-big-4.png', location: 'Chicago', following: false },
  { id: 5, name: 'Sarah Thompson', avatar: '/images/avatar/avatar-big-5.png', location: 'Houston', following: true },
  { id: 6, name: 'David Wilson', avatar: '/images/avatar/avatar-big-1.png', location: 'Philadelphia', following: false },
  { id: 7, name: 'Jessica Anderson', avatar: '/images/avatar/avatar-big-2.png', location: 'Phoenix', following: true },
  { id: 8, name: 'Christopher Martinez', avatar: '/images/avatar/avatar-big-3.png', location: 'San Antonio', following: false },
  { id: 9, name: 'Ashley Davis', avatar: '/images/avatar/avatar-big-4.png', location: 'San Diego', following: true },
  { id: 10, name: 'Matthew Taylor', avatar: '/images/avatar/avatar-big-5.png', location: 'Dallas', following: false },
  { id: 11, name: 'Brittany Clark', avatar: '/images/avatar/avatar-big-1.png', location: 'San Jose', following: true },
  { id: 12, name: 'Joshua Lewis', avatar: '/images/avatar/avatar-big-2.png', location: 'Austin', following: false },
  { id: 13, name: 'Amanda Lee', avatar: '/images/avatar/avatar-big-3.png', location: 'Jacksonville', following: true },
  { id: 14, name: 'Brandon Walker', avatar: '/images/avatar/avatar-big-4.png', location: 'Fort Worth', following: false },
  { id: 15, name: 'Stephanie Hall', avatar: '/images/avatar/avatar-big-5.png', location: 'Columbus', following: true },
  { id: 16, name: 'Kevin Young', avatar: '/images/avatar/avatar-big-1.png', location: 'Charlotte', following: false },
  { id: 17, name: 'Melissa Allen', avatar: '/images/avatar/avatar-big-2.png', location: 'Detroit', following: true },
  { id: 18, name: 'Brian King', avatar: '/images/avatar/avatar-big-3.png', location: 'El Paso', following: false },
  { id: 19, name: 'Kimberly Wright', avatar: '/images/avatar/avatar-big-4.png', location: 'Memphis', following: true },
  { id: 20, name: 'Andrew Green', avatar: '/images/avatar/avatar-big-5.png', location: 'Denver', following: false },
  { id: 21, name: 'Lauren Hill', avatar: '/images/avatar/avatar-big-1.png', location: 'Washington', following: true },
  { id: 22, name: 'Ryan Scott', avatar: '/images/avatar/avatar-big-2.png', location: 'Boston', following: false },
  { id: 23, name: 'Megan Baker', avatar: '/images/avatar/avatar-big-3.png', location: 'Nashville', following: true },
  { id: 24, name: 'Jacob Carter', avatar: '/images/avatar/avatar-big-4.png', location: 'Seattle', following: false }
]
const Followers: React.FC = () => {
  const [followers, setFollowers] = useState<Follower[]>(follwerList)

  const toggleFollow = (id: number) => {
    setFollowers(followers.map((follower) => (follower.id === id ? { ...follower, following: !follower.following } : follower)))
  }

  return (
    <div className="col-span-12">
      <div className="white-box overflow-x-hidden">
        <div className="flex justify-between items-center bb-dashed-n30">
          <h5>Followers</h5>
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
          {followers.map((follower) => (
            <div key={follower.id} className="n20-box !p-2 md:!p-4 xl:!p-6 flex justify-between items-center col-span-12 md:col-span-6 xxxl:col-span-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <img src={follower.avatar} className="size-10 xl:size-14 rounded-full" alt="" />
                <div>
                  <p className="l-text font-medium text-neutral-700 dark:text-neutral-0 mb-0.5">{follower.name}</p>
                  <p className="s-text flex items-center gap-1">
                    <i className="las la-map-marker text-lg"></i> <span>{follower.location}</span>
                  </p>
                </div>
              </div>
              <div onClick={() => toggleFollow(follower.id)}>
                {follower.following ? (
                  <button className="btn-primary-outlined">Follow</button>
                ) : (
                  <button className="h6 flex items-center gap-2 text-primary-300">
                    <i className="las la-check text-xl"></i> Followed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <Pagination />
      </div>
    </div>
  )
}

export default Followers
