import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Modal from '@/components/shared/Modal'
import { useState } from 'react'

const Payment = () => {
  const [openModal, setOpenModal] = useState(false)
  return (
    <>
      <div className="space-y-4 xxl:space-y-6">
        <BreadCrumb title="Fast & Easy Checkout" items={['Pages', 'Payment']} />

        <section className="text-neutral-700 dark:text-neutral-20 bg-neutral-0 dark:bg-neutral-904 py-14 lg:py-28 relative">
          <img src="/images/testimonial-el-2.png" className="absolute lg:top-10 max-md:hidden lg:left-10 top-5 left-5" alt="" />
          <img src="/images/why-choose-el-2.png" width="337" className="absolute top-24 xxl:top-32 max-lg:hidden right-10 xl:right-24 xxl:right-36" alt="" />
          <div className="container">
            <div className="max-w-xl mx-auto text-center mb-10 lg:mb-[60px] relative z-[3]">
              <h5 className="text-secondary-300 mb-4">Payment Method</h5>
              <h2 className="mb-3 lg:mb-6 leading-tight">Complete Your Purchase</h2>
              <p>We offer flexible payment options to fit your needs. Whether you prefer credit cards, debit cards, we have a solution for you.</p>
            </div>
            <div className="grid grid-cols-12 gap-4 lg:gap-6 relative">
              <img src="/images/why-choose-el-3.png" className="absolute -bottom-10 xl:-left-10" alt="" />
              <div className="col-span-12 lg:col-span-7 xxl:col-span-8 flex flex-col gap-4 lg:gap-6 relative z-[2]">
                <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 sm:p-4 md:p-6 xl:p-8">
                  <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Billing Address</h4>
                  <form className="grid grid-cols-2 gap-4 lg:gap-6">
                    <div className="col-span-2 md:col-span-1">
                      <input type="text" className="rounded-full border border-neutral-30 dark:border-neutral-500 w-full bg-neutral-0 dark:bg-neutral-904 py-4 px-6" placeholder="Personal Name..." />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <input type="number" className="rounded-full border border-neutral-30 dark:border-neutral-500 w-full bg-neutral-0 dark:bg-neutral-904 py-4 px-6" placeholder="Phone Number..." />
                    </div>
                    <div className="col-span-2">
                      <input type="email" className="rounded-full border border-neutral-30 dark:border-neutral-500 w-full bg-neutral-0 dark:bg-neutral-904 py-4 px-6" placeholder="Email Address..." />
                    </div>
                    <div className="col-span-2">
                      <input type="text" className="rounded-full border border-neutral-30 dark:border-neutral-500 w-full bg-neutral-0 dark:bg-neutral-904 py-4 px-6" placeholder="Local Address..." />
                    </div>
                  </form>
                </div>
                <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 sm:p-4 md:p-6 xl:p-8">
                  <h4 className="border-b border-dashed border-neutral-40 dark:border-neutral-400 mb-5 pb-5">Payment Method</h4>
                  <form className="grid grid-cols-2 gap-4 lg:gap-6">
                    <div className="col-span-2">
                      <div className="rounded-full w-full bg-neutral-0 dark:bg-neutral-904 py-4 px-6 flex justify-between items-center border border-neutral-30 dark:border-neutral-500">
                        <div className="custom-radio">
                          <input type="radio" id="paypal" name="payment" />
                          <label htmlFor="paypal" className="default">
                            Paypal
                          </label>
                        </div>
                        <img src="/images/paypal.png" alt="" />
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="border border-neutral-30 dark:border-neutral-500 rounded-xl md:rounded-[32px] py-4 px-3 sm:px-6 bg-neutral-0 dark:bg-neutral-904">
                        <div className="flex justify-between items-center mb-4">
                          <div className="custom-radio">
                            <input type="radio" id="card" name="payment" />
                            <label htmlFor="card" className="default">
                              Credit/Debit card
                            </label>
                          </div>
                          <div className="flex gap-2 max-sm:hidden">
                            <img src="/images/mastercard.png" alt="" />
                            <img src="/images/payoneer.png" alt="" />
                            <img src="/images/visa.png" alt="" />
                          </div>
                        </div>
                        <CustomSelect
                          options={[
                            { label: '**** **** ****3652-Jane', value: '**** **** ****3652-Jane' },
                            { label: '**** **** ****3652-hello', value: '**** **** ****3652-hello' },
                            { label: '**** **** ****3652-Badol', value: '**** **** ****3652-Badol' },
                            { label: '**** **** ****3652-John', value: '**** **** ****3652-John' },
                            { label: '**** **** ****3652-Kane', value: '**** **** ****3652-Kane' }
                          ]}
                        />
                        <div className="flex justify-end mt-3">
                          <span onClick={() => setOpenModal(true)} className="font-semibold text-primary-300 flex items-center gap-3 cursor-pointer select-none">
                            <i className="las la-plus text-xl"></i>
                            Add New Card
                          </span>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-5 xxl:col-span-4 relative z-[2]">
                <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl border border-neutral-30 dark:border-neutral-500 p-3 sm:p-4 md:p-6 xl:p-8">
                  <p className="l-text mb-3">Price</p>
                  <div className="flex gap-4 items-end mb-6 pb-6 lg:pb-10 border-b border-dashed border-neutral-40 dark:border-neutral-500">
                    <i className="las la-tag text-3xl"></i>
                    <span>From</span>
                    <div className="flex items-start gap-1">
                      <h2>$9.99</h2>
                      <i id="tooltip-pricing" className="las la-info-circle"></i>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-4 xxl:gap-6 border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-6 pb-6">
                    <li className="flex justify-between items-center">
                      <span className="m-text">Billed Monthly</span>
                      <label htmlFor="switch14" className="switch flex justify-center">
                        <input id="switch14" type="checkbox" defaultChecked />
                        <span className="inner primary"></span>
                      </label>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="m-text">Convenience Fee</span>
                      <span className="text-error-300 uppercase font-medium">Premium</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="m-text">Base Price</span>
                      <span className="m-text font-medium">$9.99</span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="m-text">State Tax</span>
                      <span className="m-text font-medium">$5</span>
                    </li>
                  </ul>
                  <div className="flex justify-between items-center border-b border-dashed border-neutral-40 dark:border-neutral-500 mb-6 xl:mb-10 pb-6">
                    <span className="m-text">Total</span>
                    <span className="m-text font-medium">$1025</span>
                  </div>
                  <button className="btn-primary w-full">Upgrade Plan</button>
                  <div className="mt-8">
                    <p className="m-text mb-4 flex items-center gap-1">
                      <i className="las la-check-circle text-primary-300 text-2xl"></i> Secure credit card payment
                    </p>
                    <p className="s-text">This is a secure 128-bit SSL encrypted payment</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Modal title="Add New Card" isOpen={openModal} onClose={() => setOpenModal(false)}>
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
            <button type="submit" className="btn-primary">
              Add Now
            </button>
            <button type="reset" className="btn-primary-outlined">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </>
  )
}

export default Payment
