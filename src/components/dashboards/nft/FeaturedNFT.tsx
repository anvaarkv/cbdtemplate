import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const FeaturedNFT = () => {
  const nftData = [
    {
      id: 1,
      image: '/images/nft-collection-1.png',
      title: 'Filtered Portrait',
      type: 'Artwork',
      likes: '19.5k',
      highestBid: '75.56 ETH',
      currentPrice: '24.75 ETH'
    },
    {
      id: 2,
      image: '/images/nft-collection-2.png',
      title: 'Walking On Air',
      type: 'Artwork',
      likes: '19.5k',
      highestBid: '75.56 ETH',
      currentPrice: '24.75 ETH'
    },
    {
      id: 3,
      image: '/images/nft-collection-3.png',
      title: 'Filtered Portrait',
      type: 'Artwork',
      likes: '19.5k',
      highestBid: '75.56 ETH',
      currentPrice: '24.75 ETH'
    }
  ]

  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 bb-dashed-n30">
        <h4>Featured NFTs Artworks</h4>
        <div className="flex gap-4">
          <button className="nft-prev size-10 text-xl f-center text-primary-300 border border-primary-300 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300">
            <i className="las la-angle-left"></i>
          </button>
          <button className="nft-next size-10 text-xl f-center text-primary-300 border border-primary-300 rounded-full hover:bg-primary-300 hover:text-neutral-0 duration-300">
            <i className="las la-angle-right"></i>
          </button>
        </div>
      </div>
      <Swiper
        slidesPerView="auto"
        loop={true}
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{
          delay: 3500
        }}
        navigation={{
          nextEl: '.nft-next',
          prevEl: '.nft-prev'
        }}
        pagination={{
          el: '.nft-pagination',
          clickable: true
        }}
        breakpoints={{
          1400: {
            slidesPerView: 2,
            spaceBetween: 24
          }
        }}
        className="swiper nft-slider"
      >
        {nftData.map((nft) => (
          <SwiperSlide key={nft.id}>
            <div className="bg-neutral-20 dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500 rounded-xl p-3 group">
              <div className="relative mb-5 xxl:mb-8 after:-bottom-full group-hover:after:bottom-0 after:left-0 after:rounded-xl after:duration-300 overflow-hidden rounded-xl after:w-full after:h-2/3 after:absolute group-hover:after:bg-gradient-to-t after:from-black after:to-transparent">
                <img src={nft.image} className="rounded-xl w-full" alt="" />
                <a href="#" className="absolute btn-primary -top-full z-[3] group-hover:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
                  <i className="las la-gavel text-lg"></i> Place Bid
                </a>
              </div>
              <div className="px-2 xl:px-4 pb-2 xl:pb-4">
                <div className="flex justify-between items-start bb-dashed-primary">
                  <div>
                    <p className="xl-text mb-2">{nft.title}</p>
                    <p className="s-text">{nft.type}</p>
                  </div>
                  <p className="font-medium m-text flex items-center gap-2">
                    <i className="lar la-heart"></i>
                    {nft.likes}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p>
                    <i className="las la-tag text-primary-300 text-lg"></i> Highest : <span className="font-medium">{nft.highestBid}</span>
                  </p>
                  <p className="m-text font-medium">{nft.currentPrice}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="nft-pagination flex justify-center mt-4 xxl:mt-6"></div>
    </div>
  )
}

export default FeaturedNFT
