const Hero = () => {
  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box xxl:!p-6">
      <div className="bg-primary-5 rounded-xl rtl:scale-x-[-1] overflow-hidden p-6 h-full xxl:py-[45px] xxl:pl-14 bg-cover flex items-center flex-wrap sm:flex-nowrap relative" style={{ backgroundImage: 'url(/images/nft-hero-bg.png)' }}>
        <div className="size-[192px] rounded-full opacity-30 blur-[100px] bg-warning-300 absolute -bottom-10 -right-10"></div>
        <div className="max-w-[438px] rtl:scale-x-[-1] rtl:mr-auto">
          <h2 className="mb-3 xxl:mb-6 leading-tight">Discover, Collect, Sell and Create NFTs.</h2>
          <p className="mb-6 xl:mb-8 l-text">The world's first and largest digital marketplace, you need to be sure there isn't anything.</p>
          <div className="flex gap-4 flex-wrap">
            <a href="#" className="btn-primary">
              Discover Now
            </a>
            <a href="#" className="btn-error">
              Create NFT
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
