import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import Modal from '@/components/shared/Modal'
import React, { useState } from 'react'

interface Customer {
  id: number
  name: string
  address: string
  isDefault: boolean
}

interface InvoiceProduct {
  id: number
  title: string
  desc: string
  qty: number
  price: number
}
const products = [
  { id: 1, title: 'Web Development', desc: 'Web Development', qty: 2, price: 100 },
  { id: 2, title: 'SEO', desc: 'SEO', qty: 3, price: 100 },
  { id: 3, title: 'Marketing', desc: 'Marketing', qty: 2, price: 100 }
]
const EditInvoice: React.FC = () => {
  const [invoiceProducts, setInvoiceProducts] = useState<InvoiceProduct[]>(products)
  const [shipping, setShipping] = useState<number>(10)
  const [discount, setDiscount] = useState<number>(5)
  const [tax, setTax] = useState<number>(10)
  const [customers] = useState<Customer[]>([
    { id: 1, name: 'Jayvion Simon', address: '4140 Parker Rd. Allentown, New Mexico 31134', isDefault: true },
    { id: 2, name: 'Lucian Obraian', address: '2367 Sunset Blvd. Los Angeles, California 90028', isDefault: false },
    { id: 3, name: 'Alen Shopon', address: '1633 Broadway, New York, NY 10019', isDefault: false },
    { id: 4, name: 'Alfred Kinsey', address: '3550 Waukegan Rd. McHenry, Illinois 60050', isDefault: false },
    { id: 5, name: 'Mark Mullarey', address: '1901 Chouteau Ave. St. Louis, Missouri 63103', isDefault: false },
    { id: 6, name: 'John Hopkins', address: '5501 Royalmount Ave. Montreal, Quebec H4P 1H9, Canada', isDefault: false }
  ])
  const [selectedFrom, setSelectedFrom] = useState<Customer>(customers[0])
  const [selectedTo, setSelectedTo] = useState<Customer | null>(customers[1])
  const [isFromModalOpen, setIsFromModalOpen] = useState<boolean>(false)
  const [isToModalOpen, setIsToModalOpen] = useState<boolean>(false)

  const removeItem = (id: number) => {
    setInvoiceProducts(invoiceProducts.filter((item) => item.id !== id))
  }

  const getTotal = () => {
    return invoiceProducts.reduce((total, product) => total + product.price * product.qty, 0)
  }

  const addItem = () => {
    setInvoiceProducts([...invoiceProducts, { id: invoiceProducts.length + 1, title: '', desc: '', qty: 1, price: 0 }])
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Edit Invoice" items={['Invoice', 'Edit']} />
      <div className="white-box">
        <h4 className="bb-dashed-n30">Edit Invoice</h4>
        <div className="white-box xxl:p-[60px]">
          {/* From and To */}
          <div className="mb-7 xxl:mb-10 grid sm:grid-cols-2 max-sm:gap-5 sm:divide-x divide-dashed divide-neutral-30 dark:divide-neutral-500">
            {/* From Section */}
            <div className="ltr:sm:pr-5 rtl:sm:pl-5 xxl:ltr:pr-10 xxl:rtl:pl-10">
              <div className="flex justify-between items-center mb-4">
                <p className="xl-text font-medium text-neutral-100">From:</p>
                <button onClick={() => setIsFromModalOpen(true)} className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
                  <i className="las la-pen"></i>
                </button>
              </div>
              <p className="m-text font-medium mb-4">{selectedFrom.name}</p>
              <span className="m-text">{selectedFrom.address}</span>
              {/* From Modal */}
              <Modal isOpen={isFromModalOpen} title="Customer List" onClose={() => setIsFromModalOpen(false)}>
                <div className="flex flex-col gap-4 lg:gap-6">
                  <div className="flex gap-4 xxl:gap-6">
                    <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex items-center">
                      <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
                      <span className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                        <i className="las la-search text-2xl"></i>
                      </span>
                    </form>
                    <button className="btn-primary-outlined shrink-0 xl:px-3 xl:py-2">
                      <i className="las la-plus text-xl"></i>Add New
                    </button>
                  </div>
                  <div className="max-h-[350px] overflow-y-auto flex flex-col gap-4 custom-scrollbar">
                    {customers.map((customer) => (
                      <div
                        onClick={() => {
                          setSelectedFrom(customer), setIsFromModalOpen(false)
                        }}
                        key={customer.id}
                        className="white-box xl:p-6 hover:bg-primary-50 duration-300 cursor-pointer"
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <h5>{customer.name}</h5>
                          {customer.isDefault && <button className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold">Default</button>}
                        </div>
                        <p className="s-text">{customer.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Modal>
            </div>
            {/* To Section */}
            <div className="ltr:sm:pl-5 rtl:sm:pr-5 xxl:ltr:pl-10 xxl:rtl:pr-10">
              <div className="flex justify-between items-center mb-4">
                <p className="xl-text font-medium text-neutral-100">To:</p>
                <button onClick={() => setIsToModalOpen(true)} className="size-11 rounded-full f-center bg-neutral-0 dark:bg-neutral-904 border border-neutral-30 dark:border-neutral-500 text-xl hover:bg-neutral-20 dark:hover:bg-neutral-903 duration-300">
                  <i className={selectedTo ? 'las la-pen' : 'las la-plus'}></i>
                </button>
              </div>
              {selectedTo && (
                <>
                  <p className="m-text font-medium mb-4">{selectedTo.name}</p>
                  <span className="m-text">{selectedTo.address}</span>
                </>
              )}
              {/* To Modal */}
              <Modal isOpen={isToModalOpen} title="Customer List" onClose={() => setIsToModalOpen(false)}>
                <div className="flex flex-col gap-4 lg:gap-6">
                  <div className="flex gap-4 xxl:gap-6">
                    <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border border-neutral-40 dark:border-neutral-500 p-1 flex items-center">
                      <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Search..." />
                      <span className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
                        <i className="las la-search text-2xl"></i>
                      </span>
                    </form>
                    <button className="btn-primary-outlined shrink-0 xl:px-3 xl:py-2">
                      <i className="las la-plus text-xl"></i> Add New
                    </button>
                  </div>
                  <div className="max-h-[350px] overflow-y-auto flex flex-col gap-4 custom-scrollbar">
                    {customers.map((customer) => (
                      <div
                        onClick={() => {
                          setSelectedTo(customer), setIsToModalOpen(false)
                        }}
                        key={customer.id}
                        className="white-box xl:p-6 hover:bg-primary-50 duration-300 cursor-pointer"
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <h5>{customer.name}</h5>
                          {customer.isDefault && <button className="bg-info-300/10 text-xs text-info-300 rounded-lg py-1 px-3 font-semibold">Default</button>}
                        </div>
                        <p className="s-text">{customer.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Modal>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="n20-box xl:p-6 grid grid-cols-12 gap-4 xxl:gap-6 mb-7 xxl:mb-10">
            {/* Invoice Number */}
            <div className="col-span-12 md:col-span-6 xl:col-span-3">
              <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="invoiceNumber" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                  Invoice Number
                </label>
                <input type="text" id="invoiceNumber" placeholder="INV-1920" className="w-full bg-transparent py-2.5 lg:py-3.5" disabled />
              </div>
            </div>
            {/* Service */}
            <div className="col-span-12 md:col-span-6 xl:col-span-3">
              <CustomSelect
                controlClassName="!rounded-3xl !py-2 !border-neutral-40 dark:!border-neutral-500 !bg-transparent"
                placeholder="Status"
                defaultValue={{ label: 'Paid', value: 'paid' }}
                options={[
                  { label: 'Paid', value: 'paid' },
                  { label: 'Unpaid', value: 'unpaid' },
                  { label: 'Pending', value: 'pending' },
                  { label: 'Canceled', value: 'canceled' },
                  { label: 'Refunded', value: 'refunded' }
                ]}
              />
            </div>
            {/* Create Date */}
            <div className="col-span-12 md:col-span-6 xl:col-span-3">
              <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="createDate" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                  Create Date
                </label>
                <input type="date" id="createDate" className="w-full bg-transparent py-2.5 lg:py-3.5" />
              </div>
            </div>
            {/* Due Date */}
            <div className="col-span-12 md:col-span-6 xl:col-span-3">
              <div className="relative flex items-center gap-4 rounded-full border border-neutral-40 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="dueDate" className="absolute -top-2 bg-neutral-20 px-2 text-xs dark:bg-neutral-903">
                  Due Date
                </label>
                <input type="date" id="dueDate" className="w-full bg-transparent py-2.5 lg:py-3.5" />
              </div>
            </div>
          </div>

          {/* Product List */}
          <div className="bb-dashed-n30 xxl:mb-10 xxl:pb-10">
            <p className="xl-text font-medium text-neutral-100 mb-6">Details</p>
            {invoiceProducts.map((item) => (
              <div key={item.id}>
                {/* Product details inputs */}
                <div className="grid grid-cols-12 gap-4 xxl:gap-6 mb-6">
                  {/* Title */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <div className="relative flex items-center gap-4 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor={`title-${item.id}`} className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Title
                      </label>
                      <input
                        type="text"
                        id={`title-${item.id}`}
                        placeholder="Enter Title"
                        value={item.title}
                        onChange={(e) => {
                          const newProducts = [...invoiceProducts]
                          newProducts[newProducts.findIndex((p) => p.id === item.id)].title = e.target.value
                          setInvoiceProducts(newProducts)
                        }}
                        className="w-full bg-transparent py-2.5 lg:py-3.5"
                      />
                    </div>
                  </div>
                  {/* Description */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <div className="relative flex items-center gap-4 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor={`desc-${item.id}`} className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Description
                      </label>
                      <input
                        type="text"
                        id={`desc-${item.id}`}
                        placeholder="Enter Desc..."
                        value={item.desc}
                        onChange={(e) => {
                          const newProducts = [...invoiceProducts]
                          newProducts[newProducts.findIndex((p) => p.id === item.id)].desc = e.target.value
                          setInvoiceProducts(newProducts)
                        }}
                        className="w-full bg-transparent py-2.5 lg:py-3.5"
                      />
                    </div>
                  </div>
                  {/* Service Dropdown */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <CustomSelect
                      controlClassName="!rounded-full !py-2 !border-neutral-40 dark:!border-neutral-500 !bg-transparent"
                      placeholder="SelectService"
                      options={[
                        { label: 'Web Development', value: 'web-development' },
                        { label: 'SEO', value: 'seo' },
                        { label: 'Marketing', value: 'marketing' },
                        { label: 'Design', value: 'design' },
                        { label: 'Development', value: 'development' },
                        { label: 'Other', value: 'other' }
                      ]}
                      defaultValue={{ label: 'Web Development', value: 'web-development' }}
                    />
                  </div>
                  {/* Quantity */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <div className="relative flex items-center gap-4 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor={`qty-${item.id}`} className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Quantity
                      </label>
                      <input
                        type="number"
                        id={`qty-${item.id}`}
                        value={item.qty}
                        onChange={(e) => {
                          const newProducts = [...invoiceProducts]
                          newProducts[newProducts.findIndex((p) => p.id === item.id)].qty = Number(e.target.value)
                          setInvoiceProducts(newProducts)
                        }}
                        placeholder="Quantity"
                        className="w-full bg-transparent py-3 lg:py-3.5"
                      />
                    </div>
                  </div>
                  {/* Price */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <div className="relative flex items-center gap-2 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor={`price-${item.id}`} className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Price
                      </label>
                      <i className="las la-dollar-sign text-lg"></i>
                      <input
                        type="number"
                        id={`price-${item.id}`}
                        value={item.price}
                        onChange={(e) => {
                          const newProducts = [...invoiceProducts]
                          newProducts[newProducts.findIndex((p) => p.id === item.id)].price = Number(e.target.value)
                          setInvoiceProducts(newProducts)
                        }}
                        placeholder="0.00"
                        className="w-full bg-transparent py-3 lg:py-3.5"
                      />
                    </div>
                  </div>
                  {/* Total */}
                  <div className="col-span-12 sm:col-span-6 lg:col-span-4 xxl:col-span-3 4xl:col-span-2">
                    <div className="relative flex items-center gap-2 rounded-full border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                      <label htmlFor={`total-${item.id}`} className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                        Total
                      </label>
                      <i className="las la-dollar-sign text-lg"></i>
                      <input type="number" id={`total-${item.id}`} value={item.price * item.qty} placeholder="0.00" className="w-full bg-transparent py-3 lg:py-3.5" disabled />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end mb-6">
                  <button onClick={() => removeItem(item.id)} className="flex items-center gap-2 text-error-300 font-semibold">
                    <i className="las la-trash text-xl"></i> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between flex-wrap gap-4 items-center mb-6">
            <button onClick={addItem} className="flex items-center gap-2 font-semibold text-primary-300">
              <i className="las la-plus-circle"></i> Add Item
            </button>
            <div className="flex items-center flex-wrap gap-4 xxl:gap-6">
              <div className="relative flex items-center gap-4 rounded-full border w-[160px] border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="shipping" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Shipping($)
                </label>
                <input type="number" id="shipping" value={shipping} onChange={(e) => setShipping(Number(e.target.value))} placeholder="Enter Shipping" className="w-full bg-transparent py-3 lg:py-3.5" />
              </div>
              <div className="relative flex items-center gap-4 rounded-full border w-[160px] border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="discount" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Discount($)
                </label>
                <input type="number" id="discount" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} placeholder="Enter Discount" className="w-full bg-transparent py-3 lg:py-3.5" />
              </div>
              <div className="relative flex items-center gap-4 rounded-full border w-[160px] border-neutral-30 px-4 dark:border-neutral-500 lg:px-6">
                <label htmlFor="tax" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Taxes($)
                </label>
                <input type="number" id="tax" value={tax} onChange={(e) => setTax(Number(e.target.value))} placeholder="Enter Taxes" className="w-full bg-transparent py-3 lg:py-3.5" />
              </div>
            </div>
          </div>
          <div className="flex justify-end bb-dashed-n30 xxl:mb-10 xxl:pb-10">
            <div className="w-[300px] flex flex-col divide-y divide-neutral-30 dark:divide-neutral-500">
              <div className="flex justify-between items-center">
                <p className="py-3 xl:py-4 px-5">Subtotal</p>
                <p>{getTotal() || '-'}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="py-3 xl:py-4 px-5">Shipping</p>
                <p>{shipping || '-'}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="py-3 xl:py-4 px-5">Discount</p>
                <p>{discount || '-'}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="py-3 xl:py-4 px-5">Taxes</p>
                <p>{tax || '-'}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="py-3 xl:py-4 px-5 font-semibold">Total</p>
                <p>{getTotal() + shipping - discount + tax}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4 flex-wrap xxl:gap-6">
            <button className="btn-primary">Create &amp; Send</button>
            <button className="btn-primary-outlined">Save as Draft</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditInvoice
