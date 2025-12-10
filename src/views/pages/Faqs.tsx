import BreadCrumb from '@/components/shared/BreadCrumb'
import FaqList from '@/components/shared/Faqs'
const faq1 = [
  {
    id: 1,
    que: 'How can I contact customer support?',
    ans: 'You can contact customer support through the "Contact Us" section on our website or by emailing support@company.com.'
  },
  {
    id: 2,
    que: 'What payment methods do you accept?',
    ans: 'We accept various payment methods including credit cards, PayPal, and bank transfers.'
  },
  {
    id: 3,
    que: 'Can I track my order?',
    ans: 'Yes, you can track your order through the "Order History" section in your account.'
  },
  {
    id: 4,
    que: 'Do you offer international shipping?',
    ans: 'Yes, we offer international shipping to most countries. Shipping fees and delivery times may vary based on location.'
  },
  {
    id: 5,
    que: 'What is your return policy?',
    ans: 'We offer a 30-day return policy for unused and unopened items. Please visit our "Returns" page for more details.'
  }
]

const faq2 = [
  {
    id: 6,
    que: 'How do I reset my password?',
    ans: 'You can reset your password by clicking on the "Forgot Password" link on the login page and following the instructions.'
  },
  {
    id: 7,
    que: 'Can I update my shipping address after placing an order?',
    ans: 'You can update your shipping address within 24 hours of placing your order by contacting our customer support.'
  },
  {
    id: 8,
    que: 'Do you offer gift cards?',
    ans: 'Yes, we offer gift cards in various denominations. You can purchase them from our "Gift Cards" section.'
  },
  {
    id: 9,
    que: 'How can I subscribe to your newsletter?',
    ans: 'You can subscribe to our newsletter by entering your email address in the subscription box at the bottom of our website.'
  },
  {
    id: 10,
    que: 'What should I do if I receive a damaged item?',
    ans: 'If you receive a damaged item, please contact our customer support immediately with your order details and a photo of the damaged item.'
  }
]
const Faqs = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="How can we help you?" items={['Pages', 'Faqs']} />

      <section className="white-box">
        <div>
          {/* <!-- faq categoires --> */}
          <div className="grid grid-cols-12 gap-4 lg:gap-6 mb-8 lg:mb-10">
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-1.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Managing Your Account</p>
            </a>
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-2.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Payment</p>
            </a>
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-3.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Delivery</p>
            </a>
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-4.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Problem with the Product</p>
            </a>
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-5.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Return &amp; Refund</p>
            </a>
            <a href="#" className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-2 p-4 lg:p-6 rounded-xl border border-neutral-30 dark:border-neutral-500 bg-primary-300/10 dark:bg-neutral-903 text-center flex flex-col items-center gap-6 hover:border-primary-300 dark:hover:border-primary-300 duration-300 group">
              <img src="/images/faq/faq-6.png" className="group-hover:scale-110 duration-300" alt="" />
              <p className="l-text font-medium">Guarantees and Assurances</p>
            </a>
          </div>

          {/* <!-- faqs --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Frequently asked questions</h4>
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="col-span-2 lg:col-span-1">
                <FaqList items={faq1} />
              </div>
              <div className="col-span-2 lg:col-span-1">
                <FaqList items={faq2} />
              </div>
            </div>
          </div>

          {/* <!-- right help form --> */}
          <div className="n20-box mt-6 cursor-cell">
            <h4 className="bb-dashed-n40">Haven't found the right help?</h4>
            <form className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="col-span-2 md:col-span-1">
                <input type="text" className="rounded-full w-full bg-neutral-0 dark:bg-neutral-904 py-2 px-4 md:py-4 md:px-6" placeholder="Enter Name..." />
              </div>
              <div className="col-span-2 md:col-span-1">
                <input type="number" className="rounded-full w-full bg-neutral-0 dark:bg-neutral-904 py-2 px-4 md:py-4 md:px-6" placeholder="Enter Number..." />
              </div>
              <div className="col-span-2">
                <input type="email" className="rounded-full w-full bg-neutral-0 dark:bg-neutral-904 py-2 px-4 md:py-4 md:px-6" placeholder="Enter Email..." />
              </div>
              <div className="col-span-2">
                <textarea className="rounded-[32px] w-full bg-neutral-0 dark:bg-neutral-904 py-2 px-4 md:py-4 md:px-6" rows={4} placeholder="Say Something..."></textarea>
              </div>
              <div className="col-span-2 mt-1 lg:mt-4">
                <button className="btn-primary">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Faqs
