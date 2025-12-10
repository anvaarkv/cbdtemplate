import BreadCrumb from '@/components/shared/BreadCrumb'
import ConfettiExplosion from 'react-confetti-explosion'
import { Link } from 'react-router-dom'

const CheckoutSuccess = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Checkout Success" items={['Pages', 'Checkout Success']} />

      <div className="white-box">
        <div className="flex justify-center">
          <ConfettiExplosion particleCount={250} force={0.8} duration={3000} width={2000} />
        </div>

        {/* <!-- Checkout Success --> */}
        <div className="container text-center">
          <img className="mx-auto" src="/images/thank-you.png" alt="" />
          <div className="bb-dashed-n30 xl:mb-8 xl:pb-8 max-w-3xl mx-auto">
            <h2 className="mb-4 lg:mb-6 mt-10 xl:mt-14">Thank you for your purchase!</h2>
            <p className="l-text mb-4 lg:mb-6">Thanks for placing order</p>
            <p className="l-text mb-4 lg:mb-6 text-secondary-300">021654-dhh541-4551sr-4542ghu4-51</p>
            <p className="max-w-[480px] mx-auto">We will send you a notification within 5 days when it ships.If you have any question or queries then fell to get in contact us. All the best</p>
          </div>
          <div className="flex justify-center flex-wrap gap-6">
            <Link to="/shop" className="btn-primary-outlined">
              <i className="las la-angle-left text-xl"></i>
              Continue Shopping
            </Link>
            <button className="btn-primary">
              <i className="las la-download text-xl"></i>
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSuccess
