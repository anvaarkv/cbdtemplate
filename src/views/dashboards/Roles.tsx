import CustomSelect from '@/components/shared/CustomSelect'
import Dropdown from '@/components/shared/Dropdown'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'
const permissionList = [
  { name: 'Administrator Access', read: false, write: false, create: false },
  { name: 'User Management', read: false, write: false, create: false },
  { name: 'Content Management', read: false, write: false, create: false },
  { name: 'Disputes Management', read: false, write: false, create: false },
  { name: 'Database Management', read: false, write: false, create: false },
  { name: 'Financial Management', read: false, write: false, create: false },
  { name: 'Reporting', read: false, write: false, create: false },
  { name: 'API Control', read: false, write: false, create: false },
  { name: 'Repository Management', read: false, write: false, create: false },
  { name: 'Payroll', read: false, write: false, create: false }
]
const roleList = [
  { id: 123, title: 'Administrator', users: 12 },
  { id: 456, title: 'Manager', users: 17 },
  { id: 789, title: 'Users', users: 11 },
  { id: 101, title: 'Support', users: 8 },
  { id: 202, title: 'Restricted User', users: 4 },
  { id: 303, title: 'Vendor', users: 23 }
]
const userList = [
  { id: 1, checked: false, user: 'Dianne Russell', email: 'dianne@example.com', plan: 'Team', role: 'Admin', status: 'active', image: '/images/users/user-sm-1.png', billing: 'Manual-Cash' },
  { id: 2, checked: false, user: 'Jacob Jones', email: 'jacob@example.com', plan: 'Basic', role: 'Author', status: 'inactive', image: '/images/users/user-sm-2.png', billing: 'Auto Debit' },
  { id: 3, checked: false, user: 'Cody Fisher', email: 'cody@example.com', plan: 'Enterprise', role: 'Editor', status: 'pending', image: '/images/users/user-sm-3.png', billing: 'Manual Credit Card' },
  { id: 4, checked: false, user: 'Angela Kova', email: 'angela@example.com', plan: 'Company', role: 'Maintainer', status: 'active', image: '/images/users/user-sm-4.png', billing: 'Manual-Cash' },
  { id: 5, checked: false, user: 'Diane Peyton', email: 'diane@example.com', plan: 'Basic', role: 'Subscriber', status: 'pending', image: '/images/users/user-sm-5.png', billing: 'Auto Debit' },
  { id: 6, checked: false, user: 'Michael Green', email: 'michael@example.com', plan: 'Enterprise', role: 'Admin', status: 'active', image: '/images/users/user-sm-6.png', billing: 'Manual Credit Card' },
  { id: 7, checked: false, user: 'Emily Walker', email: 'emily@example.com', plan: 'Company', role: 'Author', status: 'active', image: '/images/users/user-sm-1.png', billing: 'Manual-Cash' },
  { id: 8, checked: false, user: 'Noah McDonald', email: 'noah@example.com', plan: 'Team', role: 'Editor', status: 'inactive', image: '/images/users/user-sm-2.png', billing: 'Auto Debit' },
  { id: 9, checked: false, user: 'Abby Russler', email: 'abby@example.com', plan: 'Basic', role: 'Maintainer', status: 'active', image: '/images/users/user-sm-3.png', billing: 'Manual Credit Card' },
  { id: 10, checked: false, user: 'Andrew Stitt', email: 'andrew@example.com', plan: 'Enterprise', role: 'Subscriber', status: 'active', image: '/images/users/user-sm-4.png', billing: 'Manual-Cash' },
  { id: 11, checked: false, user: 'Emma Wilson', email: 'emma@example.com', plan: 'Company', role: 'Admin', status: 'inactive', image: '/images/users/user-sm-5.png', billing: 'Auto Debit' },
  { id: 12, checked: false, user: 'Liam Moore', email: 'liam@example.com', plan: 'Team', role: 'Author', status: 'active', image: '/images/users/user-sm-6.png', billing: 'Manual Credit Card' },
  { id: 13, checked: false, user: 'Olivia Taylor', email: 'olivia@example.com', plan: 'Basic', role: 'Editor', status: 'pending', image: '/images/users/user-sm-1.png', billing: 'Manual-Cash' },
  { id: 14, checked: false, user: 'William Harris', email: 'william@example.com', plan: 'Enterprise', role: 'Maintainer', status: 'active', image: '/images/users/user-sm-2.png', billing: 'Auto Debit' },
  { id: 15, checked: false, user: 'Sophia Davis', email: 'sophia@example.com', plan: 'Company', role: 'Subscriber', status: 'active', image: '/images/users/user-sm-3.png', billing: 'Manual Credit Card' },
  { id: 16, checked: false, user: 'Mason Wilson', email: 'mason@example.com', plan: 'Team', role: 'Admin', status: 'inactive', image: '/images/users/user-sm-4.png', billing: 'Manual-Cash' },
  { id: 17, checked: false, user: 'Isabella Clark', email: 'isabella@example.com', plan: 'Basic', role: 'Author', status: 'active', image: '/images/users/user-sm-5.png', billing: 'Auto Debit' },
  { id: 18, checked: false, user: 'Jacob Rodriguez', email: 'jacob@example.com', plan: 'Enterprise', role: 'Editor', status: 'active', image: '/images/users/user-sm-6.png', billing: 'Manual Credit Card' },
  { id: 19, checked: false, user: 'Mia Garcia', email: 'mia@example.com', plan: 'Company', role: 'Maintainer', status: 'pending', image: '/images/users/user-sm-1.png', billing: 'Manual-Cash' },
  { id: 20, checked: false, user: 'Michael Brown', email: 'michael@example.com', plan: 'Team', role: 'Subscriber', status: 'active', image: '/images/users/user-sm-2.png', billing: 'Auto Debit' }
]
const Roles = () => {
  const [permissions, setPermissions] = useState(permissionList)
  const [roles, setRoleList] = useState(roleList)
  const [selectAll, setSelectAll] = useState(false)
  const [roleModal, setRoleModal] = useState(false)
  const [users, setUsers] = useState(userList)
  const toggleSelectAll = () => {
    const newSelectAll = !permissions.every((p) => p.read && p.write && p.create)
    setSelectAll(newSelectAll)
    setPermissions(
      permissions.map((p) => ({
        ...p,
        read: newSelectAll,
        write: newSelectAll,
        create: newSelectAll
      }))
    )
  }

  const togglePermission = (index: number, action: 'read' | 'write' | 'create') => {
    setPermissions(permissions.map((p, idx) => (idx === index ? { ...p, [action]: !p[action] } : p)))
    setSelectAll(permissions.map((p, idx) => (idx === index ? { ...p, [action]: !p[action] } : p)).every((p) => p.read && p.write && p.create))
  }
  //   const handleSelect = (id: number) => {
  //     setUsers(users.map((user) => (user.id === id ? { ...user, checked: !user.checked } : user)))
  //   }
  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    if (name === 'select-all') {
      setUsers(users.map((user) => ({ ...user, checked: checked })))
    } else {
      setUsers(users.map((user) => (user.id.toString() === name ? { ...user, checked: checked } : user)))
    }
  }
  const isAllChecked = () => {
    return users.every((user) => user.checked)
  }
  return (
    <>
      <div className="space-y-4 xxl:space-y-6">
        {/* <!-- roles list --> */}
        <div className="white-box">
          <div className="flex items-center justify-between bb-dashed-n30">
            <h4>Roles List</h4>
            <button onClick={() => setRoleModal(true)} className="btn-primary-outlined">
              <i className="las la-plus-circle"></i> Add New Role
            </button>
            <Modal title="Add New Role" isOpen={roleModal} modalClass="w-full max-w-[892px]" onClose={() => setRoleModal(false)}>
              <div>
                <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6 mb-6">
                  <label htmlFor="role_name" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                    Role Name
                  </label>
                  <input type="text" id="role_name" placeholder="Enter Role" className="w-full bg-transparent py-3 lg:py-4" />
                </div>
                <p className="l-text font-medium mb-6">Role Permissions</p>
                <div>
                  <div className="overflow-x-auto whitespace-nowrap">
                    <table className="w-full whitespace-nowrap">
                      <thead>
                        <tr className="border-y border-neutral-30 dark:border-neutral-500">
                          <td className="px-6 py-4 font-medium m-text">Name</td>
                          <td className="px-6 py-4 font-medium m-text"></td>
                          <td className="px-6 py-4 font-medium m-text"></td>
                          <td className="px-6 py-4 font-medium m-text">
                            <label htmlFor="selectAll" className="option">
                              <input type="checkbox" id="selectAll" aria-checked={selectAll} checked={selectAll} onChange={toggleSelectAll} />
                              <span className="checkbox primary"></span>
                              Select All
                            </label>
                          </td>
                        </tr>
                      </thead>
                      <tbody>
                        {permissions.map((permission, index) => (
                          <tr className="border-b border-neutral-30 dark:border-neutral-500" key={index}>
                            <td className="px-6 py-4 font-medium m-text">{permission.name}</td>
                            <td className="px-6 py-4 font-medium m-text">
                              <label htmlFor={`read-${permission.name.replace(/\s+/g, '-')}`} className="option">
                                <input type="checkbox" id={`read-${permission.name.replace(/\s+/g, '-')}`} aria-checked="false" checked={permission.read} onChange={() => togglePermission(index, 'read')} />
                                <span className="checkbox primary"></span>
                                Read
                              </label>
                            </td>
                            <td className="px-6 py-4 font-medium m-text">
                              <label htmlFor={`write-${permission.name.replace(/\s+/g, '-')}`} className="option">
                                <input type="checkbox" id={`write-${permission.name.replace(/\s+/g, '-')}`} aria-checked="false" checked={permission.write} onChange={() => togglePermission(index, 'write')} />
                                <span className="checkbox primary"></span>
                                Write
                              </label>
                            </td>
                            <td className="px-6 py-4 font-medium m-text">
                              <label htmlFor={`create-${permission.name.replace(/\s+/g, '-')}`} className="option">
                                <input type="checkbox" id={`create-${permission.name.replace(/\s+/g, '-')}`} aria-checked="false" checked={permission.create} onChange={() => togglePermission(index, 'create')} />
                                <span className="checkbox primary"></span>
                                Create
                              </label>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <button className="btn-primary">Submit Now</button>
                  <button className="btn-primary-outlined">Cancel</button>
                </div>
              </div>
            </Modal>
          </div>
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            {roles.map(({ id, title, users }) => {
              return (
                <div key={id} className="col-span-12 md:col-span-6 xxl:col-span-4 n20-box">
                  <div className="bb-dashed-n40 flex justify-between items-center">
                    <p className="m-text font-medium">Total {users} users</p>
                    <div className="f-center">
                      <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-1.png" alt="" />
                      <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-2.png" alt="" />
                      <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-4.png" alt="" />
                      <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2 bg-primary-300 font-semibold text-neutral-0 text-xs f-center">9+</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="mb-3">{title}</h4>
                      <button onClick={() => setRoleModal(true)} className="h6 font-semibold text-primary-300">
                        Edit Role
                      </button>
                    </div>
                    <button className="size-14 xxl:size-16 f-center border border-neutral-40 dark:border-neutral-500 rounded-lg bg-neutral-0 dark:bg-neutral-904">
                      <i className="las la-copy text-4xl text-neutral-100"></i>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {/* <!-- user list --> */}
        <div className="white-box">
          <div className="flex justify-between items-center bb-dashed-n30">
            <h4>Total Users</h4>
            <div className="flex flex-wrap items-center gap-4">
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
          <div className="bb-dashed-n30 flex justify-between items-center">
            <form className="max-w-[425px] rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 items-center flex">
              <input type="text" className="px-4 py-1 text-sm w-full bg-transparent" placeholder="Search..." />
              <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                <i className="las la-search text-xl"></i>
              </button>
            </form>
            <div className="relative min-w-[150px]">
              <CustomSelect
                defaultValue={{ label: 'Admin', value: 'admin' }}
                options={[
                  { label: 'Admin', value: 'admin' },
                  { label: 'Author', value: 'author' },
                  { label: 'Editor', value: 'editor' },
                  { label: 'Maintainer', value: 'maintainer' },
                  { label: 'Subscriber', value: 'subscriber' },
                  { label: 'Vendor', value: 'vendor' }
                ]}
              />
            </div>
          </div>
          <div className="checkboxes-container overflow-x-auto">
            <table x-show="filteredUsers.length" className="w-full whitespace-nowrap">
              <thead className="text-left">
                <tr className="bg-neutral-20 dark:bg-neutral-903">
                  <th className="px-6 py-4 duration-300 max-w-14">
                    <label htmlFor="all" className="option">
                      <input type="checkbox" name="select-all" id="all" checked={isAllChecked()} onChange={handleSelect} aria-checked="false" />
                      <span className="checkbox primary"></span>
                    </label>
                  </th>
                  <th className="px-6 py-4 duration-300">User</th>
                  <th className="px-6 py-4 duration-300">Role</th>
                  <th className="px-6 py-4 duration-300">Plan</th>
                  <th className="px-6 py-4 duration-300">Billing</th>
                  <th className="px-6 py-4 duration-300">Status</th>
                  <th className="px-6 py-4 duration-300">Action</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map(({ id, user, email, plan, role, status, image, billing, checked }) => {
                  return (
                    <tr key={id} className="border-b border-neutral-30 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:hover:bg-neutral-903">
                      <td className="px-6 py-4 max-w-14">
                        <label htmlFor={id.toString()} className="option">
                          <input type="checkbox" aria-checked="false" id={id.toString()} name={id.toString()} onChange={handleSelect} checked={checked} />
                          <span className="checkbox primary"></span>
                        </label>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img width="32" height="32" src={image} className="rounded-full" alt="" />
                          <div>
                            <p className="m-text mb-1 font-medium">{user}</p>
                            <span className="text-xs">{email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <i className="las la-user-edit text-2xl text-success-300"></i>
                          <span>{role}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span>{plan}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span>{billing}</span>
                      </td>
                      <td className="px-6 py-4">
                        {status === 'active' && <span className="py-2 px-5 rounded-3xl text-xs text-success-300 bg-success-300/10 border border-neutral-30 dark:border-neutral-500">Active</span>}
                        {status === 'inactive' && <span className="py-2 px-5 rounded-3xl text-xs text-neutral-100 dark:text-neutral-50 bg-neutral-40 dark:bg-neutral-400 border border-neutral-30 dark:border-neutral-500">Inactive</span>}
                        {status === 'pending' && <span className="py-2 px-5 rounded-3xl text-xs text-warning-300 bg-warning-300/20 border border-neutral-30 dark:border-neutral-500">Pending</span>}
                      </td>
                      <td className="px-6 py-4">
                        <Dropdown>
                          <li>
                            <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                              <i className="las la-user-edit text-xl"></i> Edit
                            </span>
                          </li>
                          <li>
                            <span className="flex items-center hover:text-primary-300 gap-2 cursor-pointer rounded px-3 py-1.5 text-sm leading-normal duration-300 hover:bg-primary-50">
                              <i className="las la-trash text-xl"></i> Delete
                            </span>
                          </li>
                        </Dropdown>
                      </td>
                    </tr>
                  )
                })}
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
                  </button>{' '}
                  <button>
                    <i className="las la-angle-right text-xl rtl:rotate-180"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Roles
