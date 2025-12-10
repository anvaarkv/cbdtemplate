import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Modal from '@/components/shared/Modal'
import React, { useEffect, useState } from 'react'
import OutsideClickHandler from 'react-outside-click-handler'
import { Link } from 'react-router-dom'

const UserList = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [users, setUsers] = useState([
    { id: 1, checked: false, name: 'Dianne Russell', email: 'dianne@example.com', phone: '(603)-555-0125', company: 'Facebook', role: 'Product Manager', status: 'active', image: '/images/users/user-sm-1.png' },
    { id: 2, checked: false, name: 'John Smith', email: 'john@example.com', phone: '(212)-555-0123', company: 'Google', role: 'Software Engineer', status: 'pending', image: '/images/users/user-sm-2.png' },
    { id: 3, checked: false, name: 'Jane Doe', email: 'jane@example.com', phone: '(415)-555-0130', company: 'Apple', role: 'UI/UX Designer', status: 'banned', image: '/images/users/user-sm-3.png' },
    { id: 4, checked: false, name: 'Michael Johnson', email: 'michael@example.com', phone: '(305)-555-0128', company: 'Amazon', role: 'Data Analyst', status: 'rejected', image: '/images/users/user-sm-4.png' },
    { id: 5, checked: false, name: 'Emily Williams', email: 'emily@example.com', phone: '(713)-555-0127', company: 'Microsoft', role: 'Project Manager', status: 'active', image: '/images/users/user-sm-5.png' },
    { id: 6, checked: false, name: 'David Anderson', email: 'david@example.com', phone: '(718)-555-0126', company: 'Netflix', role: 'Front-end Developer', status: 'pending', image: '/images/users/user-sm-6.png' },
    { id: 7, checked: false, name: 'Jessica Garcia', email: 'jessica@example.com', phone: '(817)-555-0129', company: 'Tesla', role: 'Marketing Specialist', status: 'banned', image: '/images/users/user-sm-1.png' },
    { id: 8, checked: false, name: 'Robert Rodriguez', email: 'robert@example.com', phone: '(901)-555-0124', company: 'Uber', role: 'Business Analyst', status: 'active', image: '/images/users/user-sm-2.png' },
    { id: 9, checked: false, name: 'Ashley Wilson', email: 'ashley@example.com', phone: '(615)-555-0131', company: 'Airbnb', role: 'Quality Assurance', status: 'active', image: '/images/users/user-sm-3.png' },
    { id: 10, checked: false, name: 'Matthew Taylor', email: 'matthew@example.com', phone: '(404)-555-0132', company: 'Dropbox', role: 'DevOps Engineer', status: 'pending', image: '/images/users/user-sm-4.png' },
    { id: 11, checked: false, name: 'Brittany Clark', email: 'brittany@example.com', phone: '(312)-555-0133', company: 'Spotify', role: 'Full-stack Developer', status: 'banned', image: '/images/users/user-sm-5.png' },
    { id: 12, checked: false, name: 'Joshua Lewis', email: 'joshua@example.com', phone: '(214)-555-0134', company: 'Twitter', role: 'Content Writer', status: 'active', image: '/images/users/user-sm-6.png' },
    { id: 13, checked: false, name: 'Amanda Lee', email: 'amanda@example.com', phone: '(904)-555-0135', company: 'Snapchat', role: 'Graphic Designer', status: 'active', image: '/images/users/user-sm-1.png' },
    { id: 14, checked: false, name: 'Brandon Walker', email: 'brandon@example.com', phone: '(817)-555-0136', company: 'LinkedIn', role: 'Sales Representative', status: 'pending', image: '/images/users/user-sm-2.png' },
    { id: 15, checked: false, name: 'Stephanie Hall', email: 'stephanie@example.com', phone: '(614)-555-0137', company: 'Pinterest', role: 'HR Manager', status: 'pending', image: '/images/users/user-sm-3.png' },
    { id: 16, checked: false, name: 'Kevin Young', email: 'kevin@example.com', phone: '(704)-555-0138', company: 'Salesforce', role: 'Customer Support', status: 'rejected', image: '/images/users/user-sm-4.png' },
    { id: 17, checked: false, name: 'Melissa Allen', email: 'melissa@example.com', phone: '(313)-555-0139', company: 'Oracle', role: 'Financial Analyst', status: 'active', image: '/images/users/user-sm-5.png' },
    { id: 18, checked: false, name: 'Brian King', email: 'brian@example.com', phone: '(915)-555-0140', company: 'IBM', role: 'Network Administrator', status: 'pending', image: '/images/users/user-sm-6.png' },
    { id: 19, checked: false, name: 'Kimberly Wright', email: 'kimberly@example.com', phone: '(901)-555-0141', company: 'Dell', role: 'Social Media Manager', status: 'banned', image: '/images/users/user-sm-1.png' },
    { id: 20, checked: false, name: 'Andrew Green', email: 'andrew@example.com', phone: '(303)-555-0142', company: 'HP', role: 'Database Administrator', status: 'active', image: '/images/users/user-sm-2.png' }
  ])
  const [filteredUsers, setFilteredUsers] = useState(users)

  useEffect(() => {
    filterUserByStatus(activeTab)
  }, [activeTab])

  const filterUserByStatus = (status: string) => {
    if (status === 'all') {
      setFilteredUsers(users)
    } else {
      setFilteredUsers(users.filter((user) => user.status === status))
    }
  }

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setFilteredUsers(filteredUsers.map((user) => ({ ...user, checked: checked })))
    } else {
      setFilteredUsers(filteredUsers.map((user) => (user.id === parseInt(name) ? { ...user, checked: checked } : user)))
    }
  }

  const isAllChecked = () => {
    return filteredUsers.every((item) => item.checked === true)
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb items={['User', 'List']} title="User List" />

      <div className="white-box">
        <div className="flex flex-wrap gap-4 justify-between items-center bb-dashed-n30">
          <h4>User List</h4>
          <div className="flex flex-wrap items-center gap-4">
            <form className="max-w-[425px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 items-center flex">
              <CustomSelect
                options={[
                  { label: 'Role', value: '' },
                  { label: 'Product Manager', value: 'one' },
                  { label: 'Software Engineer', value: 'two' },
                  { label: 'Data Analyst', value: 'three' },
                  { label: 'Project Manager', value: 'four' }
                ]}
                controlClassName="!rounded-3xl min-w-max"
              />
              <input type="text" className="px-4 py-1 text-sm w-full bg-transparent" placeholder="Search..." />
              <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                <i className="las la-search text-xl"></i>
              </button>
            </form>
            <Link to="/create-user" className="btn-primary-outlined">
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
        <div className="bb-dashed-n30">
          <div className="col-span-12 flex max-w-max flex-wrap gap-4 rounded-xl md:rounded-[40px] border border-neutral-30 p-3 dark:border-neutral-500">
            <button
              onClick={() => {
                setActiveTab('all')
                filterUserByStatus('all')
              }}
              className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === 'all' ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}
            >
              all
            </button>
            <button
              onClick={() => {
                setActiveTab('active')
                filterUserByStatus('active')
              }}
              className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === 'active' ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}
            >
              active
            </button>
            <button
              onClick={() => {
                setActiveTab('pending')
                filterUserByStatus('pending')
              }}
              className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === 'pending' ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}
            >
              pending
            </button>
            <button
              onClick={() => {
                setActiveTab('banned')
                filterUserByStatus('banned')
              }}
              className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === 'banned' ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}
            >
              banned
            </button>
            <button
              onClick={() => {
                setActiveTab('rejected')
                filterUserByStatus('rejected')
              }}
              className={`rounded-full capitalize px-4 py-2 text-sm font-semibold lg:px-6 lg:py-2.5 ${activeTab === 'rejected' ? 'bg-primary-300 text-neutral-0' : 'bg-neutral-20 dark:bg-neutral-903'}`}
            >
              rejected
            </button>
          </div>
        </div>
        <div className={`flex flex-wrap justify-between items-center gap-3 mb-4 xl:mb-6 ${activeTab !== 'all' ? '' : 'hidden'}`}>
          <p>{filteredUsers.length} results found</p>
          <div className="flex items-center gap-4">
            <span>Status: </span>
            <div className="chip soft-default">
              <span className="icon">
                <i className="las la-layer-group"></i>
              </span>
              <span>{activeTab}</span>
              <span
                className="icon cursor-pointer"
                onClick={() => {
                  setActiveTab('all')
                  filterUserByStatus('all')
                }}
              >
                <i className="las la-times"></i>
              </span>
            </div>
            <button
              className="flex items-center gap-2 text-error-300 font-semibold text-sm"
              onClick={() => {
                setActiveTab('all')
                filterUserByStatus('all')
              }}
            >
              <i className="las la-trash text-base"></i>
              Clear
            </button>
          </div>
        </div>
        <div className="checkboxes-container overflow-x-auto">
          <table className="w-full whitespace-nowrap">
            <thead className="text-left">
              <tr className="bg-neutral-20 dark:bg-neutral-903">
                <th className="px-6 py-3.5 duration-300">
                  <label htmlFor="checkbox2" className="option">
                    <input type="checkbox" name="select-all" id="checkbox2" checked={isAllChecked()} onChange={handleSelect} aria-checked="false" />
                    <span className="checkbox primary"></span>
                  </label>
                </th>
                <th className="px-6 py-3.5 duration-300">Name</th>
                <th className="px-6 py-3.5 duration-300">Phone Number</th>
                <th className="px-6 py-3.5 duration-300">Company</th>
                <th className="px-6 py-3.5 duration-300">Role</th>
                <th className="px-6 py-3.5 duration-300">Status</th>
                <th className="px-6 py-3.5 duration-300">Action</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <UserRow key={user.id} user={user} handleSelect={handleSelect} />
              ))}
            </tbody>
          </table>
          <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5">
              <div className="flex gap-4 items-center">
                <p>Rows per page :</p>
                <select name="rows" id="rows" className="bg-transparent dark:bg-neutral-904">
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
              <div className="f-center gap-4">
                <p>1-10 of 100</p>
                <button>
                  <i className="las la-angle-left text-xl rtl:rotate-180"></i>
                </button>
                <button>
                  <i className="las la-angle-right text-xl rtl:rotate-180"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserList

const UserRow = ({ user, handleSelect }: { user: any; handleSelect: any }) => {
  const [dropdown, setDropdown] = useState(false)
  const [editUser, setEditUser] = useState(false)
  const [deleteUser, setDeleteUser] = useState(false)
  return (
    <tr key={user.id} className={`border-b border-neutral-30 hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300 dark:border-neutral-500 ${user.checked ? 'bg-neutral-20 dark:bg-neutral-903' : 'bg-neutral-0 dark:bg-neutral-904'}`}>
      <td className="px-6 py-3">
        <label htmlFor={user.id.toString()} className="option">
          <input type="checkbox" id={user.id.toString()} name={user.id.toString()} checked={user.checked} onChange={handleSelect} aria-checked="false" />
          <span className="checkbox primary"></span>
        </label>
      </td>
      <td className="px-6 py-3">
        <div className="flex items-center gap-3">
          <img src={user.image} width="32" className="rounded-full" alt="" />
          <div>
            <p className="m-text mb-1 font-medium">{user.name}</p>
            <span className="text-xs">{user.email}</span>
          </div>
        </div>
      </td>
      <td className="px-6 py-3">
        <span>{user.phone}</span>
      </td>
      <td className="px-6 py-3">
        <span>{user.company}</span>
      </td>
      <td className="px-6 py-3">
        <span>{user.role}</span>
      </td>
      <td className="px-6 py-3">
        {user.status === 'active' && <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border border-neutral-30 dark:border-neutral-500">Active</span>}
        {user.status === 'rejected' && <span className="py-2 px-5 rounded-3xl text-xs text-neutral-100 bg-neutral-40 dark:bg-neutral-400 border border-neutral-30 dark:border-neutral-500">Rejected</span>}
        {user.status === 'pending' && <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-300/20 border border-neutral-30 dark:border-neutral-500">Pending</span>}
        {user.status === 'banned' && <span className="py-2 px-5 rounded-3xl text-xs text-error-300 bg-error-300/20 border border-neutral-30 dark:border-neutral-500">Banned</span>}
      </td>
      <td>
        <OutsideClickHandler onOutsideClick={() => setDropdown(false)}>
          <div className="relative flex">
            <i className="las la-ellipsis-v cursor-pointer text-2xl" onClick={() => setDropdown(!dropdown)}></i>
            <ul className={`horiz-option ${dropdown ? 'show' : 'hide'}`}>
              <li onClick={() => setEditUser(true)}>
                <span className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903 hover:text-primary-300">
                  <i className="las la-pen text-xl"></i> Edit
                </span>
                <Modal isOpen={editUser} title="Edit User" onClose={() => setEditUser(false)} modalClass="!max-w-3xl">
                  <div className="py-3 px-4 md:px-6 lg:px-8 rounded-xl border border-info-75 bg-info-50 flex justify-between items-center">
                    <div className="flex gap-5 items-center">
                      <i className="las la-info-circle text-3xl text-info-300"></i>
                      <span className="l-text font-medium text-info-500">Account is waiting for confirmation!</span>
                    </div>
                    <i className="las la-times text-2xl text-info-500 cursor-pointer p-1 rounded-full hover:bg-info-75/20 duration-300"></i>
                  </div>
                  <div className="grid grid-cols-2 gap-4 xxl:gap-6 my-6">
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="name" value="Elenor Pena" placeholder="Full Name" />
                        <label htmlFor="name">Active</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="email" id="email" value="example@gmail.com" placeholder="email" />
                        <label htmlFor="email">Email Address</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="phone" value="(307) 555-0133" placeholder="Phone" />
                        <label htmlFor="phone">Phone Number</label>
                      </div>
                    </div>
                    <div className="col-span-1"></div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="state" value="Los Rios" placeholder="State" />
                        <label htmlFor="state">State/Region</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="city" value="Tirat Carmel" placeholder="City" />
                        <label htmlFor="city">City</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="address" value="7529 E. Pecan St." placeholder="address" />
                        <label htmlFor="address">Address</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="number" id="zip" value="32254" placeholder="Phone" />
                        <label htmlFor="zip">Zip/Code</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="company" value="Louis Vuitton" placeholder="Company" />
                        <label htmlFor="company">Company</label>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="form-input">
                        <input type="text" id="role_2" value="Senior Product Manager" placeholder="Phone" />
                        <label htmlFor="role_2">Role</label>
                      </div>
                    </div>
                    <div className="col-span-2"></div>
                  </div>
                  <div className="flex gap-4 xxl:gap-6">
                    <button className="btn-primary" onClick={() => setEditUser(false)}>
                      Update
                    </button>
                    <button className="btn-primary-outlined" onClick={() => setEditUser(false)}>
                      Cancel
                    </button>
                  </div>
                </Modal>
              </li>
              <li onClick={() => setDeleteUser(true)}>
                <span className="flex items-center gap-2 cursor-pointer rounded px-3 py-2 text-sm leading-normal duration-300 hover:bg-primary-50 dark:hover:bg-neutral-903 hover:text-primary-300">
                  <i className="las la-trash text-xl"></i> Delete
                </span>
                <Modal isOpen={deleteUser} title="Delete User" onClose={() => setDeleteUser(false)}>
                  <div className="p-5 text-center">
                    <div className="mx-auto w-fit rounded-full bg-error-300/10 p-4 text-error-300 ring-2 ring-error-300/50">
                      <i className="las la-trash text-5xl"></i>
                    </div>
                    <div className="mx-auto mt-5 text-base sm:w-3/4">Are you sure you want to delete?</div>
                    <div className="mt-8 f-center">
                      <button onClick={() => setDeleteUser(false)} type="button" className="btn-error-outlined xl:py-2 xl:px-5">
                        Cancel
                      </button>
                      <button onClick={() => setDeleteUser(false)} type="button" className="btn-primary ltr:ml-4 rtl:mr-4 xl:py-2 xl:px-5">
                        Delete
                      </button>
                    </div>
                  </div>
                </Modal>
              </li>
            </ul>
          </div>
        </OutsideClickHandler>
      </td>
    </tr>
  )
}
