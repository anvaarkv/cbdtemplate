import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const Products = () => {
  const products = [
    {
      image: '/images/product-1.png',
      title: 'Smart Home Device',
      tag: 'Featured App'
    },
    {
      image: '/images/product-2.png',
      title: 'Colorful Sneaker Purple',
      tag: 'Featured App'
    },
    {
      image: '/images/product-3.png',
      title: 'Levitating Handbag',
      tag: 'Featured App'
    },
    {
      image: '/images/product-4.png',
      title: 'Smart Home Device',
      tag: 'Featured App'
    },
    {
      image: '/images/product-5.png',
      title: 'Modern Headphones',
      tag: 'Featured App'
    }
  ]

  return (
    <div dir="ltr" className="col-span-12 md:col-span-5 xxl:col-span-4">
      <Swiper
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false
        }}
        pagination={{
          el: '.product-pagination',
          clickable: true
        }}
        modules={[Autoplay, Pagination]}
        wrapperClass="rounded-xl"
        className="swiper product-slider relative rounded-xl max-h-[360px]"
      >
        {products.map((product, index) => (
          <SwiperSlide key={index} className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent overflow-hidden">
            <img src={product.image} className="rounded-xl object-center object-cover w-full h-full" alt="" />
            <div className="absolute left-0 top-24 lg:top-40 z-[3] p-5 xxl:p-6">
              <span className="py-1.5 text-xs inline-flex px-3 rounded-3xl bg-secondary-75 text-secondary-500 font-medium">{product.tag}</span>
              <h4 className="text-white mt-4 mb-4 xxl:mb-6">{product.title}</h4>
              <a href="#" className="btn-primary">
                Buy Now
              </a>
            </div>
          </SwiperSlide>
        ))}

        <div className="product-pagination"></div>
      </Swiper>
    </div>
  )
}

export default Products
