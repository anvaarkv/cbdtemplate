import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const ProductSlider = () => {
  const collections = [
    { image: '/images/nft-collection-1.png', itemCount: '745+', title: 'Collectibles' },
    { image: '/images/nft-collection-2.png', itemCount: '745+', title: 'Graphic Styles' },
    { image: '/images/nft-collection-3.png', itemCount: '745+', title: '3D Styles' },
    { image: '/images/nft-collection-4.png', itemCount: '745+', title: 'Crypto Cards' },
    { image: '/images/nft-collection-5.png', itemCount: '745+', title: 'Artworks' }
  ]

  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <div className="bb-dashed-n30 flex justify-between items-center">
        <h4>Top Collections</h4>
        <a className="flex items-center gap-2 text-primary-300 h6" href="#">
          See All <i className="las la-arrow-right"></i>
        </a>
      </div>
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
        className="swiper product-slider relative rounded-xl max-h-[350px]"
      >
        {collections.map((collection, index) => (
          <SwiperSlide key={index} className="swiper-slide relative after:bottom-0 after:left-0 after:rounded-xl rounded-xl after:w-full after:h-2/3 after:absolute after:bg-gradient-to-t after:from-black after:to-transparent">
            <img src={collection.image} className="w-full rounded-xl h-full object-cover object-center" alt="" />
            <div className="absolute bottom-0 z-[3] p-5 xl:p-6">
              <span className="text-secondary-300 inline-flex py-2 px-3 rounded-3xl bg-secondary-75 font-semibold text-xs">{collection.itemCount} Item</span>
              <h4 className="text-white mt-4">{collection.title}</h4>
            </div>
          </SwiperSlide>
        ))}
        <div className="product-pagination"></div>
      </Swiper>
    </div>
  )
}

export default ProductSlider
