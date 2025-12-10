import BreadCrumb from '@/components/shared/BreadCrumb'

const OrderDetails = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Order Details" items={['Order', 'Order Details']} />

      <div className="white-box">
        <div className="flex justify-between max-sm:flex-col gap-4 items-center bb-dashed-n30">
          <h4>Order Details</h4>
          <div className="flex items-center flex-wrap gap-3 sm:gap-4 xxl:gap-6">
            <select name="sort" className="nc-select n20">
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <button className="btn-primary-outlined xl:py-2">
              <i className="las la-pen text-xl"></i> Edit
            </button>
            <button className="btn-primary-soft xl:py-2 text-primary-300">
              <i className="las la-print text-xl"></i> Print
            </button>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4 xxl:gap-6">
          <div className="col-span-12 lg:col-span-7 xxl:col-span-8 flex flex-col gap-4 xxl:gap-6">
            <div className="n20-box">
              <div className="flex justify-between items-center bb-dashed-n40">
                <h5>Details</h5>
                <button>
                  <i className="las la-pen text-xl"></i>
                </button>
              </div>
              <div className="flex justify-between flex-wrap gap-4 items-start">
                <div className="flex items-center gap-5">
                  <img src="/images/products/product-sm-1.png" width="60" className="rounded" alt="product image" />
                  <div>
                    <p className="m-text mb-1 font-medium">Easy Cheese</p>
                    <span className="text-xs">Shoes</span>
                  </div>
                </div>
                <table className="w-[200px]">
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">x5</td>
                    <td className="py-2 m-text">$17.84</td>
                  </tr>
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">Subtotal</td>
                    <td className="py-2 m-text">$89.84</td>
                  </tr>
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">Shipping</td>
                    <td className="py-2 m-text text-error-300">-$10</td>
                  </tr>
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">Discount</td>
                    <td className="py-2 m-text text-error-300">-$10</td>
                  </tr>
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">Taxes</td>
                    <td className="py-2 m-text">$20</td>
                  </tr>
                  <tr className="flex justify-between">
                    <td className="py-2 m-text">Total</td>
                    <td className="py-2 m-text">$89.2</td>
                  </tr>
                </table>
              </div>
            </div>
            <div className="n20-box">
              <h5 className="bb-dashed-n40">History</h5>
              <div className="flex justify-between gap-4 items-start flex-wrap">
                <div className="max-w-[500px] w-full">
                  <div className="order-timeline flex w-full flex-col gap-10">
                    <div className="right !w-[95%] primary">
                      <p className="l-text font-medium mb-1">Delivery successful</p>
                      <p className="s-text">29 Feb 2024 9:11 AM</p>
                    </div>
                    <div className="right !w-[95%] default">
                      <p className="l-text font-medium mb-1">Transporting to [2]</p>
                      <p className="s-text">29 Feb 2024 9:11 AM</p>
                    </div>
                    <div className="right !w-[95%] default">
                      <p className="l-text font-medium mb-1">Transporting to [1]</p>
                      <p className="s-text">29 Feb 2024 9:11 AM</p>
                    </div>
                    <div className="right !w-[95%] default">
                      <p className="l-text font-medium mb-1">The shipping unit has picked up the goods</p>
                      <p className="s-text">29 Feb 2024 9:11 AM</p>
                    </div>
                    <div className="right !w-[95%] default">
                      <p className="l-text font-medium mb-1">Order has been created</p>
                      <p className="s-text">29 Feb 2024 9:11 AM</p>
                    </div>
                  </div>
                </div>
                <div className="white-box flex flex-col gap-5 xxl:gap-8 xxl:w-[380px]">
                  <div>
                    <p className="l-text font-medium mb-1">Order time</p>
                    <p className="s-text">24 Feb 2024 9:11 AM</p>
                  </div>
                  <div>
                    <p className="l-text font-medium mb-1">Payment time</p>
                    <p className="s-text">25 Feb 2024 9:11 AM</p>
                  </div>
                  <div>
                    <p className="l-text font-medium mb-1">Delivery time for the carrier</p>
                    <p className="s-text">26 Feb 2024 9:11 AM</p>
                  </div>
                  <div>
                    <p className="l-text font-medium mb-1">Completion time</p>
                    <p className="s-text">28 Feb 2024 9:11 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 xxl:col-span-4 flex flex-col gap-4 xxl:gap-6">
            <div className="n20-box">
              <div className="flex justify-between items-center bb-dashed-n40">
                <h5>Customer Info</h5>
                <button>
                  <i className="las la-pen text-xl"></i>
                </button>
              </div>
              <div className="flex gap-3 md:gap-4 xxl:gap-6 items-start">
                <img src="/images/users/user-s-2.png" className="rounded-full size-10 md:size-14" alt="" />
                <div>
                  <p className="l-text font-medium mb-2">Marvin McKinney</p>
                  <p className="s-text mb-6">example@gmail.com</p>
                  <button className="flex items-center gap-2 sm:gap-4 text-primary-300 font-semibold">
                    <i className="las la-plus-circle text-lg md:text-xl"></i>Add To Blacklist
                  </button>
                </div>
              </div>
            </div>
            <div className="n20-box">
              <div className="flex justify-between items-center bb-dashed-n40">
                <h5>Delivery</h5>
                <button>
                  <i className="las la-pen text-xl"></i>
                </button>
              </div>
              <table className="w-full whitespace-nowrap">
                <tr>
                  <td className="w-1/2 py-3 m-text">Ship by</td>
                  <td className="w-1/2 py-3 m-text font-medium">DHL</td>
                </tr>
                <tr>
                  <td className="w-1/2 py-3 m-text">Speedy</td>
                  <td className="w-1/2 py-3 m-text font-medium">Standard</td>
                </tr>
                <tr>
                  <td className="w-1/2 py-3 m-text">Tracking No.</td>
                  <td className="w-1/2 py-3 m-text font-medium">HFG666S6F6</td>
                </tr>
              </table>
            </div>

            <div className="n20-box">
              <div className="flex justify-between items-center bb-dashed-n40">
                <h5>Shipping</h5>
                <button>
                  <i className="las la-pen text-xl"></i>
                </button>
              </div>
              <table className="w-full">
                <tr>
                  <td className="w-1/2 py-3 m-text">Address</td>
                  <td className="w-1/2 py-3 m-text font-medium">4140 Parker Rd. Allentown, New Mexico 31134</td>
                </tr>
                <tr>
                  <td className="w-1/2 py-3 m-text">Phone number</td>
                  <td className="w-1/2 py-3 m-text font-medium">(225) 555-0118</td>
                </tr>
              </table>
            </div>

            <div className="n20-box">
              <div className="flex justify-between items-center bb-dashed-n40">
                <h5>Payment</h5>
                <button>
                  <i className="las la-pen text-xl"></i>
                </button>
              </div>
              <table className="w-full whitespace-nowrap">
                <tr>
                  <td className="w-1/2 py-3 m-text">Card Number</td>
                  <td className="w-1/2 py-3 px-3 m-text font-medium">
                    <div className="flex gap-2 flex-wrap items-start">
                      <img src="/images/mastercard-m.png" width="45" alt="" />
                      •••• •••• •••• 8854
                    </div>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails
