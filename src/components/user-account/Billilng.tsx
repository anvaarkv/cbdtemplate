import { useState } from 'react'
import CustomSelect from '../shared/CustomSelect'
import Modal from '../shared/Modal'
import VerticalOptions from '../shared/VerticalOptions'
const addressData = [
  {
    name: 'Jayvion Simon',
    type: 'Home',
    isDefault: true,
    address: '4517 Washington Ave. Manchester, Kentucky 39495'
  },
  {
    name: 'Lucian Obraian',
    type: 'Office',
    isDefault: false,
    address: '4517 Washington Ave. Manchester, Kentucky 39495'
  },
  {
    name: 'Deja Braddy',
    type: 'Office',
    isDefault: false,
    address: '4517 Washington Ave. Manchester, Kentucky 39495'
  }
]
const cardData = [
  {
    type: 'visa',
    number: '*** *** *** 4547',
    isDefault: false
  },
  {
    type: 'mastercard',
    number: '*** *** *** 1234',
    isDefault: true
  },
  {
    type: 'visa',
    number: '*** *** *** 8456',
    isDefault: false
  }
]
const invoiceData = [
  { id: '#105986', category: 'Mac', price: '$2,000', status: 'Paid', statusClass: 'text-success-300 bg-success-50' },
  { id: '#105986', category: 'Mac', price: '$2,000', status: 'Out of Stock', statusClass: 'text-error-300 bg-error-50' },
  { id: '#105986', category: 'Windows', price: '$2,000', status: 'In Progress', statusClass: 'text-warning-300 bg-warning-50' },
  { id: '#105986', category: 'Windows', price: '$2,000', status: 'Out of Stock', statusClass: 'text-error-300 bg-error-50' },
  { id: '#105986', category: 'Linux', price: '$2,000', status: 'Paid', statusClass: 'text-success-300 bg-success-50' },
  { id: '#105986', category: 'Android', price: '$2,000', status: 'Paid', statusClass: 'text-success-300 bg-success-50' }
]
const Billilng = () => {
  const [plan, setPlan] = useState('basic')
  const [billingName, setBillingName] = useState(addressData[0])
  const [paymentMethod, setPaymentMethod] = useState(cardData[0])
  const [paymentModal, setPaymentModal] = useState(false)
  const [nameModal, setNameModal] = useState(false)
  const [newCardModal, setNewCardModal] = useState(false)
  const [newAddressModal, setNewAddressModal] = useState(false)
  return (
    <div>
      <div className="flex flex-col gap-4 xxl:gap-6">
        <div className="n20-box">
          <h5 className="bb-dashed-n40">Plan</h5>
          <div className="grid grid-cols-12 gap-4 xxl:gap-6 mb-7 xl:mb-10">
            <div onClick={() => setPlan('basic')} className={`col-span-12 md:col-span-6 xl:col-span-4 cursor-pointer white-box ${plan === 'basic' ? '!border-primary-300' : 'border-neutral-300'}`}>
              <span className="size-12 lg:size-16 flex justify-center mb-6 bg-primary-300/10 items-center rounded-full border border-primary-300 text-primary-300">
                <i className="las la-home text-2xl lg:text-4xl"></i>
              </span>
              <p className="m-text font-medium mb-2">Basic</p>
              <h3>Free</h3>
            </div>
            <div onClick={() => setPlan('starter')} className={`col-span-12 md:col-span-6 xl:col-span-4 relative cursor-pointer white-box ${plan === 'starter' ? '!border-primary-300' : 'border-neutral-300'}`}>
              <span className="rounded-3xl bg-info-300/10 flex gap-2 items-center text-sm font-semibold absolute top-3 ltr:right-3 rtl:left-3 px-3 py-1">
                <i className="las la-star text-lg"></i>
                Current
              </span>
              <span className="size-12 lg:size-16 flex justify-center mb-6 bg-primary-300/10 items-center rounded-full border border-primary-300 text-primary-300">
                <i className="lab la-telegram-plane text-2xl lg:text-4xl"></i>
              </span>
              <p className="m-text font-medium mb-2">Starter</p>
              <h3>
                4.99<span className="m-text font-medium">/mo</span>
              </h3>
            </div>
            <div onClick={() => setPlan('premium')} className={`col-span-12 md:col-span-6 xl:col-span-4 cursor-pointer white-box ${plan === 'premium' ? '!border-primary-300' : 'border-neutral-300'}`}>
              <span className="size-12 lg:size-16 flex justify-center mb-6 bg-primary-300/10 items-center rounded-full border border-primary-300 text-primary-300">
                <i className="las la-layer-group text-2xl lg:text-4xl"></i>
              </span>
              <p className="m-text font-medium mb-2">Premium</p>
              <h3>
                9.99<span className="m-text font-medium">/mo</span>
              </h3>
            </div>
          </div>
          <div className="mb-5 xxl:mb-8 max-w-xl grid grid-cols-1 md:grid-cols-2 md:divide-x divide-dashed divide-neutral-40 dark:divide-neutral-500">
            <div>
              <p className="m-text mb-3">Biling Name</p>
              <div className="relative">
                <button onClick={() => setNameModal(true)} className="py-1 px-4 rounded-3xl bg-neutral-0 dark:bg-neutral-904 flex items-center gap-3">
                  <span>{billingName.name}</span>
                  <i className="las la-angle-down text-lg"></i>
                </button>
                <Modal title="Select Billing Name" isOpen={nameModal} onClose={() => setNameModal(false)} modalClass="max-w-2xl">
                  <div className="flex flex-col gap-4 lg:gap-6">
                    <div className="flex gap-4 items-center xxl:gap-6">
                      <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex items-center">
                        <input type="text" className="px-4 py-1 w-full bg-transparent" placeholder="Search..." />
                        <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                          <i className="las la-search text-xl"></i>
                        </button>
                      </form>
                      <button className="btn-primary-outlined shrink-0">
                        <i className="las la-plus-circle"></i>Add New
                      </button>
                    </div>
                    <div className="flex flex-col gap-4 xxl:gap-6">
                      {addressData.map((item, index) => (
                        <div
                          onClick={() => {
                            setBillingName(item), setNameModal(false)
                          }}
                          key={index}
                          className="white-box duration-300 cursor-pointer hover:border-primary-300 flex justify-between items-start"
                        >
                          <div className="flex items-center gap-5">
                            <span className="max-md:hidden size-10 text-primary-300 xl:size-16 rounded-full bg-primary-5 border-neutral-30 dark:border-neutral-500 f-center">
                              <i className="las la-map-marker-alt text-2xl xl:text-3xl"></i>
                            </span>
                            <div>
                              <div className="flex items-center gap-4 mb-4">
                                <h5>
                                  {item.name} <span className="font-normal text-neutral-100">({item.type})</span>
                                </h5>
                                {item.isDefault && <span className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold">Default</span>}
                              </div>
                              <p className="s-text">{item.address}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Modal>
              </div>
              <p className="m-text mb-3 mt-5 xl:mt-8">Billling Address</p>
              <p className="m-text">2972 Westheimer Rd. Santa Ana</p>
            </div>
            <div className="md:pl-5 xl:pl-8">
              <p className="m-text mb-3">Billing phone number</p>
              <p className="m-text mb-5 xl:mb-8">(405) 555-0128</p>

              <div className="relative">
                <p className="mb-4">Payment Method</p>
                <button onClick={() => setPaymentModal(true)} className="py-1 px-4 rounded-3xl bg-neutral-0 dark:bg-neutral-904 flex items-center gap-3">
                  <span>{paymentMethod.number}</span>
                  <i className="las la-angle-down text-lg"></i>
                </button>
                <Modal title="Add New Card" isOpen={paymentModal} onClose={() => setPaymentModal(false)} modalClass="max-w-xl">
                  <div className="flex flex-col gap-4 lg:gap-6">
                    <div className="flex gap-4 items-center xxl:gap-6">
                      <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex items-center">
                        <input type="text" className="px-4 py-1 w-full bg-transparent" placeholder="Search..." />
                        <button className="size-8 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                          <i className="las la-search text-xl"></i>
                        </button>
                      </form>
                      <button className="btn-primary-outlined shrink-0">
                        <i className="las la-plus-circle"></i>Add New
                      </button>
                    </div>
                    {cardData.map((card, index) => (
                      <div
                        onClick={() => {
                          setPaymentMethod(card), setPaymentModal(false)
                        }}
                        key={index}
                        className="white-box hover:bg-primary-50 duration-300 cursor-pointer"
                      >
                        <div className="flex items-center gap-4 mb-6">
                          <img src={`/images/${card.type}-m.png`} alt={`${card.type} card`} />
                          {card.isDefault && <button className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold">Default</button>}
                        </div>
                        <p className="m-text font-medium">**** **** **** {card.number}</p>
                      </div>
                    ))}
                  </div>
                </Modal>
              </div>
            </div>
          </div>
          <div className="flex gap-4 xxl:gap-6">
            <button className="btn-primary">Upgrade Plan</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>

        <div className="n20-box">
          <div className="flex justify-between gap-2 items-center bb-dashed-n40 relative">
            <h5>Payment Method</h5>
            <button onClick={() => setNewCardModal(true)} className="h6 text-primary-300 flex items-center gap-2 font-semibold">
              <i className="las la-plus-circle"></i>
              New Card
            </button>
            <Modal title="Add New Card" isOpen={newCardModal} onClose={() => setNewCardModal(false)} modalClass="max-w-xl">
              <form>
                <div className="mt-6 grid grid-cols-2 gap-4 xl:mt-8 xxxl:gap-6">
                  <div className="col-span-2">
                    <label htmlFor="card-number" className="mb-4 block font-medium md:text-lg">
                      {' '}
                      Card Number{' '}
                    </label>
                    <div className="relative rounded-3xl border border-neutral-30 bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-903">
                      <input type="number" className="w-full rounded-3xl bg-transparent px-6 py-2.5 text-sm md:py-3" placeholder="5890 - 6858 - 6332 - 9843" id="card-number" required />
                      <img src="./assets/images/mastercard.png" className="absolute top-1/2 -translate-y-1/2 ltr:right-4 rtl:left-4" width="20" height="20" alt="mastercard" />
                    </div>
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="holder" className="mb-4 block font-medium md:text-lg">
                      {' '}
                      Card Holder{' '}
                    </label>
                    <input type="text" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="Enter Name" id="holder" required />
                  </div>

                  <div className="col-span-2 md:col-span-1">
                    <label htmlFor="month" className="mb-4 block font-medium md:text-lg">
                      {' '}
                      Month{' '}
                    </label>
                    <input type="number" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="12" id="month" required />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label htmlFor="year" className="mb-4 block font-medium md:text-lg">
                      {' '}
                      Year{' '}
                    </label>
                    <input type="number" className="w-full rounded-3xl border border-neutral-30 bg-neutral-20 px-6 py-2.5 text-sm dark:border-neutral-500 dark:bg-neutral-903 md:py-3" placeholder="2027" id="year" required />
                  </div>
                  <div className="col-span-2 mt-4">
                    <button className="btn-primary w-full" type="submit">
                      Add Card
                    </button>
                  </div>
                </div>
              </form>
            </Modal>
          </div>
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            {cardData.map((card, index) => (
              <div key={index} className="col-span-12 md:col-span-6 xl:col-span-4 cursor-pointer white-box">
                <div className="flex justify-between items-start">
                  <div className="flex gap-4 items-center">
                    <img src={`/images/${card.type}-m.png`} className="border rounded-lg p-2 w-10 sm:w-auto" alt={`${card.type} card`} />
                    <div>
                      <p className="l-text font-medium mb-3">
                        {card.type.charAt(0).toUpperCase() + card.type.slice(1)} Card
                        {card.isDefault && <span className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold ml-2">Default</span>}
                      </p>
                      <p className="m-text font-medium">{card.number}</p>
                    </div>
                  </div>
                  <VerticalOptions />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="n20-box">
          <div className="flex justify-between items-center bb-dashed-n40">
            <h5>Address Book</h5>
            <button onClick={() => setNewAddressModal(true)} className="h6 text-primary-300 font-semibold flex items-center gap-2">
              <i className="las la-plus-circle"></i>
              New Address
            </button>
            <Modal title="Add New Address" isOpen={newAddressModal} onClose={() => setNewAddressModal(false)} modalClass="max-w-2xl">
              <form className="grid grid-cols-2 gap-4 xxl:gap-6">
                <div className="col-span-2 flex gap-4">
                  <div className="custom-radio">
                    <input type="radio" id="home" name="address" defaultChecked />
                    <label htmlFor="home">Home</label>
                  </div>
                  <div className="custom-radio">
                    <input type="radio" id="office" name="address" />
                    <label htmlFor="office">Office</label>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="form-input">
                    <input type="text" id="name_1" placeholder="Name" required />
                    <label htmlFor="name_1">Name</label>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="form-input">
                    <input type="email" id="email_1" placeholder="Email" required />
                    <label htmlFor="email_1">Email</label>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="form-input">
                    <input type="number" id="phone_1" placeholder="phone" required />
                    <label htmlFor="phone_1">Phone</label>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="rounded-xl border border-neutral-30 bg-neutral-0 dark:bg-neutral-904 pr-6 dark:border-neutral-500">
                    <select name="default" id="default-filled" className="w-full rounded-xl border-none bg-neutral-0 px-6 py-3 xl:py-4 focus:border-none focus:outline-none dark:bg-neutral-904">
                      <option value="" selected>
                        Country
                      </option>
                      <option value="usa">USA</option>
                      <option value="canada">Canada</option>
                      <option value="egypt">Egypt</option>
                      <option value="uk">UK</option>
                    </select>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="form-input">
                    <input type="text" id="city_1" placeholder="phone" required />
                    <label htmlFor="city_1">City</label>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="form-input">
                    <textarea id="address_1" rows={4} placeholder="Address" required></textarea>
                    <label htmlFor="address_1" className="textarea">
                      Enter Your Address
                    </label>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="form-input">
                    <input type="text" id="state_1" placeholder="Email" required />
                    <label htmlFor="state_1">State</label>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="form-input">
                    <input type="number" id="zip_1" placeholder="phone" required />
                    <label htmlFor="zip_1">Enter Zip Code</label>
                  </div>
                </div>
                <div className="col-span-2 flex gap-4 mt-2 flex-wrap">
                  <button type="submit" className="btn-primary">
                    Deliver to this Address
                  </button>
                  <button type="reset" className="btn-primary-outlined">
                    Cancel
                  </button>
                </div>
              </form>
            </Modal>
          </div>
          <div className="flex flex-col gap-4 xxl:gap-6">
            {addressData.map((address, index) => (
              <div key={index} className="white-box duration-300 flex justify-between items-start">
                <div className="flex items-center gap-5">
                  <span className="max-md:hidden size-10 text-primary-300 xl:size-16 rounded-full bg-primary-5 border-neutral-30 dark:border-neutral-500 f-center">
                    <i className="las la-map-marker-alt text-2xl xl:text-3xl"></i>
                  </span>
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <h5>
                        {address.name} <span className="font-normal text-neutral-100">({address.type})</span>
                      </h5>
                      {address.isDefault && <span className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold">Default</span>}
                    </div>
                    <p className="s-text">{address.address}</p>
                  </div>
                </div>
                <VerticalOptions />
              </div>
            ))}
          </div>
        </div>

        <div className="n20-box">
          <div className="bb-dashed-n30 flex flex-col sm:flex-row gap-4 justify-center sm:justify-between items-center">
            <h4>Invoice History</h4>
            <div className="flex items-center gap-3">
              <span>Sort By : </span>
              <CustomSelect
                options={[
                  { label: 'All', value: 'all' },
                  { label: 'Paid', value: 'paid' },
                  { label: 'Unpaid', value: 'unpaid' }
                ]}
              />
            </div>
          </div>
          <div className="checkboxes-container overflow-x-auto">
            <table className="w-full whitespace-nowrap">
              <thead className="text-left">
                <tr className="bg-neutral-0 dark:bg-neutral-904">
                  <th className="px-6 py-3.5 duration-300">Invoice ID</th>
                  <th className="px-6 py-3.5 duration-300">Category</th>
                  <th className="px-6 py-3.5 duration-300">Price</th>
                  <th className="px-6 py-3.5 duration-300">Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.map((invoice, index) => (
                  <tr key={index} className="border-b border-neutral-30 bg-neutral-20 duration-300 hover:bg-neutral-0 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                    <td className="px-6 py-4">
                      <span>{invoice.id}</span>
                    </td>
                    <td className="px-6 py-4">{invoice.category}</td>
                    <td className="px-6 py-4">
                      <span>{invoice.price}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`py-2 px-5 rounded-3xl text-xs ${invoice.statusClass} border border-neutral-30 dark:border-neutral-500`}>{invoice.status}</span>
                    </td>
                    <td>
                      <div className="flex justify-center min-w-16">
                        <VerticalOptions />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-6 flex items-center gap-5 justify-center flex-col md:flex-row md:justify-between whitespace-nowrap">
              <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5">
                <div className="flex items-center gap-4">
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
    </div>
  )
}

export default Billilng
