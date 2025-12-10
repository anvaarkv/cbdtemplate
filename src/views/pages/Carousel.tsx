import AnimCarousel from '@/components/carousel/AnimCarousel'
import BasicFour from '@/components/carousel/BasicFour'
import BasicOne from '@/components/carousel/BasicOne'
import BasicThree from '@/components/carousel/BasicThree'
import BasicTwo from '@/components/carousel/BasicTwo'
import CenterMode from '@/components/carousel/CenterMode'
import ThumbSwiperItem from '@/components/carousel/ThumbSwiper'
import BreadCrumb from '@/components/shared/BreadCrumb'

// Import Swiper styles
import 'swiper/swiper-bundle.css'
const Carousel = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Carousel" items={['Pages', 'Carousel']} />

      {/* Carousel */}
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {/* <!-- carousel basic one --> */}
          <BasicOne />

          {/* <!-- carousel basic two --> */}
          <BasicTwo />

          {/* <!-- basic three --> */}
          <BasicThree />

          {/* <!-- basic four --> */}
          <BasicFour />

          {/* <!-- Thumbs swiper --> */}
          <ThumbSwiperItem />

          {/* <!-- center mode carousel --> */}
          <CenterMode />

          {/* <!-- carousel animation --> */}
          <AnimCarousel />
        </div>
      </section>
    </div>
  )
}

export default Carousel
