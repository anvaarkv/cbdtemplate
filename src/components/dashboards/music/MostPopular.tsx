import VerticalOptions from '@/components/shared/VerticalOptions'

const MostPopular = () => {
  return (
    <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
      <div className="bb-dashed-primary flex justify-between items-center">
        <h4>Most Popular this week</h4>
        <VerticalOptions />
      </div>
      <div className="space-y-5 xxl:space-y-8 bb-dashed-primary">
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Midnight Serenade</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Echoes of Eternity</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Dancing with Stars</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Electric Dreams</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Golden Horizons</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
        <a href="#" className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-4 xxxl:gap-6">
            <div className="size-20 rounded-lg f-center">
              <img src="/images/popular-music.png" className="rounded-lg" alt="" />
              <button className="size-10 absolute rounded-full bg-error-300 text-2xl text-neutral-0 f-center">
                <i className="las la-play"></i>
              </button>
            </div>
            <div>
              <p className="l-text font-medium mb-1">Silent Reverie</p>
              <p className="s-text mb-4">Nocturnal Melodies</p>
              <button className="flex gap-3 items-center text-primary-300 font-semibold">
                Play Now <i className="las la-arrow-right"></i>
              </button>
            </div>
          </div>
        </a>
      </div>
      <a href="#" className="text-primary-300 flex items-center gap-2 font-semibold">
        See All <i className="las la-arrow-right text-xl"></i>
      </a>
    </div>
  )
}

export default MostPopular
