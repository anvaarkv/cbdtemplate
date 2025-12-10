const Hero = () => {
  return (
    <div className="col-span-12 md:col-span-7 xxl:col-span-8 overflow-hidden rounded-xl flex-wrap md:flex-nowrap p-6 xxl:py-[45px] xxl:pl-14 bg-cover flex items-center bg-success-300/10 relative max-h-[360px] rtl:scale-x-[-1]" style={{ backgroundImage: 'url(/images/e-commerce-hero.png)' }}>
      <div className="max-w-[400px] rtl:mr-auto rtl:scale-x-[-1]">
        <h2 className="mb-3 xxl:mb-6 leading-tight">Congratulations Arlene McCoy</h2>
        <p className="mb-5 xl:mb-8">Congratulations on being recognized as the top performer of the month! you've achieved an impressive 44.8% increase in sales</p>
        <a href="#" className="btn-primary">
          Go Now
        </a>
      </div>
    </div>
  )
}

export default Hero
