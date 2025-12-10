import BreadCrumb from '@/components/shared/BreadCrumb'
import Modal from '@/components/shared/Modal'
import { cn } from '@/utils/cn'
import { useState } from 'react'
import AnimateHeight from 'react-animate-height'
import { Link } from 'react-router-dom'
import Select, { ClassNamesConfig } from 'react-select'
const options = [
  { value: '**** **** ****3652-Sara', label: '**** **** ****3652-Sara' },
  { value: '**** **** ****3658-Jane', label: '**** **** ****3658-Jane' },
  { value: '**** **** ****3650-David', label: '**** **** ****3650-David' },
  { value: '**** **** ****3682-Mary', label: '**** **** ****3682-Mary' },
  { value: '**** **** ****3692-James', label: '**** **** ****3692-James' }
]

const classes: ClassNamesConfig = {
  control: (state) => {
    return cn('bg-neutral-0 xl:py-1 xl:px-2 dark:bg-neutral-904 !rounded-xl border-neutral-40  dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300')
  },
  option: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10', state.isSelected && '!bg-primary-300 hover:!bg-primary-300 !text-neutral-0')
  },
  menu: (state) => {
    return cn('bg-neutral-0 dark:bg-neutral-904')
  }
}

const addressData = [
  {
    id: 1,
    name: 'Jayvion Simon',
    type: 'Home',
    address: '4517 Washington Ave. Manchester, Kentucky 39495',
    isDefault: true
  },
  {
    id: 2,
    name: 'Lucian Obreian',
    type: 'Home',
    address: '4517 Washington Ave. Manchester, Kentucky 39495',
    isDefault: false
  },
  {
    id: 3,
    name: 'Deja Bredy',
    type: 'Office',
    address: '4517 Washington Ave. Manchester, Kentucky 39495',
    isDefault: false
  }
]
const productData = [
  {
    id: 1,
    name: 'Chuck 70 Hi Sneaker',
    image: '/images/products/product-5.png',
    size: '7',
    color: 'yellow',
    price: 11.7,
    quantity: 3,
    available: 72,
    totalPrice: 66.7
  },
  {
    id: 2,
    name: 'Classic Leather Sneaker',
    image: '/images/products/product-2.png',
    size: '8',
    color: 'white',
    price: 14.5,
    quantity: 2,
    available: 45,
    totalPrice: 29.0
  },
  {
    id: 3,
    name: 'Air Max 90 Running Shoe',
    image: '/images/products/product-3.png',
    size: '9',
    color: 'black',
    price: 18.99,
    quantity: 1,
    available: 30,
    totalPrice: 18.99
  },
  {
    id: 4,
    name: 'Ultraboost 21 Running Shoe',
    image: '/images/products/product-4.png',
    size: '10',
    color: 'blue',
    price: 22.5,
    quantity: 2,
    available: 25,
    totalPrice: 45.0
  }
]
const Checkout = () => {
  const [step, setStep] = useState(1)
  const [deliveryType, setDeliveryType] = useState('free')
  const [paymentMethod, setPaymentMethod] = useState('paypal')
  const [newAddressModal, setNewAddressModal] = useState(false)
  const [newCardModal, setNewCardModal] = useState(false)
  const [addressList, setAdderssList] = useState(addressData)
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Checkout" items={['Pages', 'Checkout']} />

      {/* <!-- Checkout --> */}
      <section className="white-box">
        <div className="flex items-center max-w-[856px] mx-auto w-full gap-3 md:gap-4 xxl:gap-6 mb-10 xl:mb-[60px]">
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-full bg-primary-300 text-neutral-0">{step == 1 ? <span>1</span> : <i className="las la-check"></i>}</div>
            <p className="m-text font-medium">Cart</p>
          </div>
          <span className="h-px grow bg-neutral-40 dark:bg-neutral-400"></span>
          <div className="flex flex-col items-center gap-2">
            <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', { 'bg-primary-300': step >= 2, 'bg-neutral-80': step < 2 })}>{step < 3 ? <span>2</span> : <i className="las la-check"></i>}</div>
            <p className="m-text font-medium">Billing &amp; Address</p>
          </div>
          <span className="h-px grow bg-neutral-40 dark:bg-neutral-400"></span>
          <div className="flex flex-col items-center gap-2">
            <div className={cn('flex size-6 items-center justify-center rounded-full text-neutral-0', { 'bg-primary-300': step >= 3, 'bg-neutral-80': step < 3 })}>{step < 4 ? <span>3</span> : <i className="las la-check"></i>}</div>
            <p className="m-text font-medium">Payment</p>
          </div>
        </div>
        {step == 1 && (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 lg:col-span-7 xl:col-span-8">
              <div className="rounded-xl p-3 sm:p-4 md:p-6 xl:p-8 bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
                <div className="flex gap-1 items-center border-b border-dashed border-neutral-30 dark:border-neutral-500 pb-6 mb-6">
                  <h4>Cart</h4>
                  <p className="l-text text-neutral-100">(4 item)</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full whitespace-nowrap">
                    <thead>
                      <tr className="bg-neutral-0 text-start dark:bg-neutral-904 border-b border-dashed border-neutral-30 dark:border-neutral-500">
                        <th className="py-5 px-6">Product</th>
                        <th className="py-5 px-6">Price</th>
                        <th className="py-5 px-6">Quantity</th>
                        <th className="py-5 px-6">Total Price</th>
                        <th className="py-5 px-6"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {productData.map((product) => (
                        <ProductRow key={product.id} {...product} />
                      ))}
                    </tbody>
                  </table>
                </div>
                <Link to="/shop" className="h-6 font-semibold text-primary-300 mt-6 flex items-center gap-2">
                  <i className="las la-arrow-left text-xl"></i>
                  Continue Shopping
                </Link>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 xl:col-span-4">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 sm:p-4 md:p-6 xl:p-8">
                <p className="l-text mb-3">Price</p>
                <div className="flex gap-4 items-end mb-6 pb-6 lg:pb-10 border-b border-dashed border-neutral-40 dark:border-neutral-500">
                  <i className="las la-tag text-3xl"></i>
                  <span>From</span>
                  <div className="flex items-start gap-1">
                    <h2>$39.99</h2>
                    <i className="las la-info-circle"></i>
                  </div>
                </div>
                <ul className="flex flex-col gap-4 xxl:gap-6 bb-dashed-n40">
                  <li className="flex justify-between items-center">
                    <span className="m-text">Base Price</span>
                    <span className="m-text font-medium">$9.99</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">State Tax</span>
                    <span className="m-text font-medium">$5</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">Shipping</span>
                    <span className="font-medium m-text">Free</span>
                  </li>
                </ul>
                <div className="mb-4">
                  <form className="rounded-full bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 p-1 flex">
                    <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Coupon" />
                    <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 flex items-center justify-center">
                      <i className="las la-arrow-right text-2xl"></i>
                    </button>
                  </form>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-4 pb-4">
                  <span className="m-text">Discount</span>
                  <span className="m-text font-medium text-error-300">$9</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-6 xl:mb-10 pb-4">
                  <span className="m-text">Total</span>
                  <span className="m-text font-medium">$1025</span>
                </div>
                <button onClick={() => setStep(2)} className="btn-primary w-full">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
        {step == 2 && (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 lg:col-span-7 xl:col-span-8">
              <div className="rounded-xl p-3 sm:p-4 md:p-6 xl:p-8 bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
                <h4 className="bb-dashed-n40">Shipping Address</h4>
                <div className="flex flex-col gap-6">
                  {addressList.map(({ id, address, isDefault, name, type }) => (
                    <div key={id} className="white-box flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <h5>
                            {name} <span className="font-normal">({type})</span>
                          </h5>
                          {isDefault && <button className="font-semibold text-info-300 text-xs md:text-sm py-1.5 bg-info-300/10 px-3 rounded-lg">Default</button>}
                        </div>
                        <p className="s-text">{address}</p>
                      </div>
                      <div className="flex items-center gap-4 xxl:gap-6 flex-wrap">
                        <button onClick={() => setAdderssList((prev) => prev.filter((item) => item.id !== id))} className="font-semibold text-error-300">
                          Delete
                        </button>
                        <button onClick={() => setStep(step + 1)} className="btn-primary-outlined">
                          Deliver to this Address
                        </button>
                      </div>
                    </div>
                  ))}
                  {addressList.length == 0 && <p className="text-center text-xl">No address found</p>}
                </div>
                <div className="flex justify-between items-center mt-6">
                  <button onClick={() => setStep(step - 1)} className="font-semibold flex items-center gap-2">
                    <i className="las la-arrow-left text-xl"></i> Back
                  </button>
                  <button onClick={() => setNewAddressModal(true)} className="flex text-primary-300 font-semibold items-center gap-3">
                    <i className="las la-plus-circle text-xl"></i> New Address
                  </button>
                  <Modal title="Add New Address" isOpen={newAddressModal} onClose={() => setNewAddressModal(false)} modalClass="max-w-2xl">
                    <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-2 gap-4 xxl:gap-6">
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
                          <input type="text" id="name" placeholder="Name" required />
                          <label htmlFor="name">Name</label>
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <div className="form-input">
                          <input type="email" id="email" placeholder="Email" required />
                          <label htmlFor="email">Email</label>
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <div className="form-input">
                          <input type="number" id="phone" placeholder="phone" required />
                          <label htmlFor="phone">Phone</label>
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
                          <input type="text" id="city" placeholder="phone" required />
                          <label htmlFor="city">City</label>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <div className="form-input">
                          <textarea id="address" rows={4} placeholder="Address" required></textarea>
                          <label htmlFor="address" className="textarea">
                            Enter Your Address
                          </label>
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <div className="form-input">
                          <input type="text" id="state" placeholder="Email" required />
                          <label htmlFor="state">State</label>
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <div className="form-input">
                          <input type="number" id="zip" placeholder="phone" required />
                          <label htmlFor="zip">Enter Zip Code</label>
                        </div>
                      </div>

                      <div className="col-span-2 flex gap-4 mt-2">
                        <button onClick={() => setStep(step + 1)} type="submit" className="btn-primary">
                          Deliver to this Address
                        </button>
                        <button type="reset" onClick={() => setNewAddressModal(false)} className="btn-primary-outlined">
                          Cancel
                        </button>
                      </div>
                    </form>
                  </Modal>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 xl:col-span-4">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 sm:p-4 md:p-6 xl:p-8">
                <p className="l-text mb-3">Price</p>
                <div className="flex gap-4 items-end mb-6 pb-6 lg:pb-10 border-b border-dashed border-neutral-40 dark:border-neutral-500">
                  <i className="las la-tag text-3xl"></i>
                  <span>From</span>
                  <div className="flex items-start gap-1">
                    <h2>$39.99</h2>
                    <i className="las la-info-circle"></i>
                  </div>
                </div>
                <ul className="flex flex-col gap-4 xxl:gap-6 bb-dashed-n40">
                  <li className="flex justify-between items-center">
                    <span className="m-text">Base Price</span>
                    <span className="m-text font-medium">$9.99</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">State Tax</span>
                    <span className="m-text font-medium">$5</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">Shipping</span>
                    <span className="font-medium m-text">Free</span>
                  </li>
                </ul>

                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-4 pb-4">
                  <span className="m-text">Discount</span>
                  <span className="m-text font-medium text-error-300">$9</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 pb-4">
                  <span className="m-text">Total</span>
                  <span className="m-text font-medium text-secondary-300">$1025</span>
                </div>
              </div>
            </div>
          </div>
        )}
        {step == 3 && (
          <div className="grid grid-cols-12 gap-4 xxl:gap-6">
            <div className="col-span-12 lg:col-span-7 xl:col-span-8 flex flex-col gap-4 lg:gap-6">
              <div className="rounded-xl p-3 sm:p-4 md:p-6 xl:p-8 bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
                <h4 className="bb-dashed-n40">Delivery</h4>
                <div className="grid grid-cols-2 gap-4 xxl:gap-6">
                  <div
                    onClick={() => {
                      setDeliveryType('free')
                    }}
                    className={cn('col-span-2 md:col-span-1 white-box flex gap-4 xxl:gap-6 items-start cursor-pointer', deliveryType == 'free' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <i className="las la-truck-loading text-3xl"></i>
                    <div className="grow">
                      <h5 className="font-semibold mb-3">Free</h5>
                      <p className="s-text">5-7 Days delivery</p>
                    </div>
                    <p className="xl-text font-medium">$00</p>
                  </div>
                  <div
                    onClick={() => {
                      setDeliveryType('standard')
                    }}
                    className={cn('col-span-2 md:col-span-1 white-box flex gap-4 xxl:gap-6 items-start cursor-pointer', deliveryType == 'standard' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <i className="las la-truck-loading text-3xl"></i>
                    <div className="grow">
                      <h5 className="font-semibold mb-3">Standard</h5>
                      <p className="s-text">3-5 Days delivery</p>
                    </div>
                    <p className="xl-text font-medium">$10</p>0.
                  </div>
                  <div
                    onClick={() => {
                      setDeliveryType('express')
                    }}
                    className={cn('col-span-2 md:col-span-1 white-box flex gap-4 xxl:gap-6 items-start cursor-pointer', deliveryType == 'express' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <i className="las la-truck-loading text-3xl"></i>
                    <div className="grow">
                      <h5 className="font-semibold mb-3">Express</h5>
                      <p className="s-text">2-3 Days delivery</p>
                    </div>
                    <p className="xl-text font-medium">$25</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-3 sm:p-4 md:p-6 xl:p-8 bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
                <h4 className="bb-dashed-n40">Payment</h4>
                <div className="flex flex-col gap-4 xxl:gap-6 mb-6">
                  <div
                    onClick={() => {
                      setPaymentMethod('paypal')
                    }}
                    className={cn('white-box cursor-pointer flex items-center justify-between gap-4', paymentMethod == 'paypal' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <div>
                      <h5 className="mb-4">Pay with Paypal</h5>
                      <p className="s-text">4517 Washington Ave. Manchester, Kentucky 39495</p>
                    </div>
                    <img src="/images/paypal.png" alt="" />
                  </div>
                  <div
                    onClick={() => {
                      setPaymentMethod('card')
                    }}
                    className={cn('white-box cursor-pointer', paymentMethod == 'card' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h5 className="mb-4">Credit / Debit Card</h5>
                        <p className="s-text">We support Mastercard, Visa, Discover and Stripe.</p>
                      </div>
                      <div className="flex gap-3">
                        <img src="/images/payoneer.png" alt="" />
                        <img src="/images/mastercard.png" alt="" />
                        <img src="/images/visa.png" alt="" />
                      </div>
                    </div>
                    <AnimateHeight height={paymentMethod == 'card' ? 'auto' : 0}>
                      <div className="mt-6 mb-4">
                        <Select
                          components={{
                            IndicatorSeparator: () => null
                          }}
                          menuPlacement="auto"
                          classNames={classes}
                          options={options}
                        />
                      </div>
                      <div className="flex justify-end">
                        <span onClick={() => setNewCardModal(true)} className="font-semibold text-primary-300 flex items-center gap-3 cursor-pointer select-none">
                          <i className="las la-plus text-xl"></i>
                          Add New Card
                        </span>
                      </div>
                      <Modal title="Add New Card" isOpen={newCardModal} onClose={() => setNewCardModal(false)}>
                        <form className="grid grid-cols-2 gap-4 xxl:gap-6">
                          <div className="col-span-2">
                            <div className="form-input">
                              <input type="number" id="card-number" placeholder="Card Number" required />
                              <label htmlFor="card-number">Card Number</label>
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="form-input">
                              <input type="text" id="card-holder" placeholder="Card Holder" required />
                              <label htmlFor="card-holder">Card Holder</label>
                            </div>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <div className="form-input">
                              <input type="text" id="expire-date" placeholder="Expire Date" required />
                              <label htmlFor="expire-date">Expiration Date</label>
                            </div>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <div className="form-input">
                              <input type="text" id="cvc" placeholder="CVC" required />
                              <label htmlFor="cvc">CVV/CVC</label>
                            </div>
                          </div>
                          <div className="col-span-2 flex items-center gap-2">
                            <i className="las la-lock text-xl"></i>
                            <p className="m-text text-neutral-100">Your transaction is secured with SSL encryption</p>
                          </div>
                          <div className="col-span-2 flex gap-4 mt-2">
                            <button type="submit" className="btn-primary" onClick={() => setNewCardModal(false)}>
                              Add Now
                            </button>
                            <button type="reset" className="btn-primary-outlined" onClick={() => setNewCardModal(false)}>
                              Cancel
                            </button>
                          </div>
                        </form>
                      </Modal>
                    </AnimateHeight>
                  </div>
                  <div
                    onClick={() => {
                      setPaymentMethod('cash')
                    }}
                    className={cn('white-box cursor-pointer flex items-center justify-between gap-4', paymentMethod == 'cash' && '!border-primary-300 dark:border-primary-300')}
                  >
                    <div>
                      <h5 className="mb-4">Cash</h5>
                      <p className="s-text">Pay with cash when your order is delivered.</p>
                    </div>
                    <img src="/images/cash.png" alt="" />
                  </div>
                </div>
                <button onClick={() => setStep(step - 1)} className="font-semibold flex items-center gap-2">
                  <i className="las la-arrow-left text-xl"></i> Back
                </button>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 xl:col-span-4 flex flex-col gap-4 xxl:gap-6">
              <div className="n20-box">
                <div className="flex justify-between items-center bb-dashed-n40">
                  <h4>Address</h4>
                  <button className="flex items-center gap-2 font-semibold">
                    <i className="las la-pen text-xl"></i>
                    <span>Edit</span>
                  </button>
                </div>
                <p className="l-text mb-4">
                  <span className="font-medium">Jayvion Simon</span> (Home)
                </p>
                <p className="mb-4 s-text">4517 Washington Ave. Manchester, Kentucky 39495</p>
                <p className="s-text">(208) 555-0112, (319) 555-0115</p>
              </div>

              <div className="n20-box">
                <p className="l-text mb-3">Price</p>
                <div className="flex gap-4 items-end mb-6 pb-6 lg:pb-10 border-b border-dashed border-neutral-40 dark:border-neutral-500">
                  <i className="las la-tag text-3xl"></i>
                  <span>From</span>
                  <div className="flex items-start gap-1">
                    <h2>$39.99</h2>
                    <i className="las la-info-circle"></i>
                  </div>
                </div>
                <ul className="flex flex-col gap-4 xxl:gap-6 bb-dashed-n40">
                  <li className="flex justify-between items-center">
                    <span className="m-text">Base Price</span>
                    <span className="m-text font-medium">$9.99</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">State Tax</span>
                    <span className="m-text font-medium">$5</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="m-text">Shipping</span>
                    <span className="font-medium m-text">Free</span>
                  </li>
                </ul>

                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-4 pb-4">
                  <span className="m-text">Discount</span>
                  <span className="m-text font-medium text-error-300">$9</span>
                </div>
                <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-6 xl:mb-10 pb-4">
                  <span className="m-text">Total</span>
                  <span className="m-text font-medium">$1025</span>
                </div>
                <Link to="/checkout-success" className="btn-primary w-full">
                  Complete Order
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default Checkout

const ProductRow = ({ name, image, size, color, price, quantity: initialQuantity, available, totalPrice }: { name: string; image: string; size: string; color: string; price: number; quantity: number; available: number; totalPrice: number }) => {
  const [quantity, setQuantity] = useState(initialQuantity)

  return (
    <tr className="border-b border-dashed border-neutral-40 dark:border-neutral-500">
      <td className="py-4">
        <div className="flex items-center gap-6">
          <div className="rounded-lg size-14 bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 p-1">
            <img src={image} alt={name} />
          </div>
          <div>
            <p className="m-text font-medium mb-3">{name}</p>
            <div className="flex items-center divide-x divide-neutral-40 dark:divide-neutral-500">
              <span className="flex items-center gap-2 ltr:pr-4 rtl:pl-4">
                Size : <span className="size-5 flex items-center justify-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 rounded text-xs">{size}</span>
              </span>
              <span className="flex items-center gap-2 ltr:pl-4 rtl:pr-4">
                Color :{' '}
                <span className="size-5 flex items-center justify-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-40 dark:border-neutral-500 rounded text-xs">
                  <span className="size-3 rounded-full" style={{ backgroundColor: color }}></span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </td>
      <td className="px-5">
        <span className="m-text">${price.toFixed(2)}</span>
      </td>
      <td className="py-3">
        <div className="flex flex-col items-start gap-2">
          <div className="p-1 border border-neutral-40 dark:border-neutral-500 bg-neutral-20 dark:bg-neutral-903 rounded-full flex items-center gap-3">
            <button onClick={() => setQuantity(Math.max(quantity - 1, 1))} className="size-7 md:size-9 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300 flex items-center justify-center bg-neutral-0 dark:bg-neutral-904">
              <i className="las la-minus text-xl"></i>
            </button>
            <span className="l-text font-medium"> {quantity} </span>
            <button onClick={() => setQuantity(quantity + 1)} className="size-7 md:size-9 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300 flex items-center justify-center bg-neutral-0 dark:bg-neutral-904">
              <i className="las la-plus text-xl"></i>
            </button>
          </div>
          <p className="text-neutral-100 text-xs">Available: {available}</p>
        </div>
      </td>
      <td className="px-5">
        <span className="m-text">${totalPrice.toFixed(2)}</span>
      </td>
      <td>
        <button className="size-10 rounded-full hover:bg-neutral-30 dark:hover:bg-neutral-500 duration-300 flex items-center justify-center">
          <i className="las la-trash text-xl"></i>
        </button>
      </td>
    </tr>
  )
}
