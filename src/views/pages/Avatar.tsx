import BreadCrumb from '@/components/shared/BreadCrumb'
import { cn } from '@/utils/cn'
const images = ['/images/avatar/avatar-1.png', '/images/avatar/avatar-2.png', '/images/avatar/avatar-3.png', '/images/avatar/avatar-4.png', '/images/avatar/avatar-5.png', '/images/avatar/avatar-6.png', '/images/avatar/avatar-7.png', '/images/avatar/avatar-8.png', '/images/avatar/avatar-9.png', '/images/avatar/avatar-10.png']
const colors = ['bg-primary-300', 'bg-secondary-300', 'bg-info-300', 'bg-success-300', 'bg-warning-300', 'bg-error-300', 'bg-neutral-900', 'bg-primary-300', 'bg-secondary-300', 'bg-info-300']
const letterColors = [
  { background: 'bg-primary-300', letter: 'A' },
  { background: 'bg-secondary-300', letter: 'B' },
  { background: 'bg-info-300', letter: 'C' },
  { background: 'bg-success-300', letter: 'D' },
  { background: 'bg-warning-300', letter: 'E' },
  { background: 'bg-error-300', letter: 'F' },
  { background: 'bg-neutral-900', letter: 'G' },
  { background: 'bg-primary-300', letter: 'H' },
  { background: 'bg-secondary-300', letter: 'K' },
  { background: 'bg-info-300', letter: 'M' }
]
const Avatar = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Avatar" items={['Pages', 'Avatar']} />
      <div className="white-box space-y-4 lg:space-y-6">
        {/* <!-- Image --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Image</h4>
          <div className="flex gap-3 md:gap-4 flex-wrap">
            {images.map((img) => (
              <img className="size-10" src={img} alt="" />
            ))}
          </div>
        </div>
        {/* <!-- Icons --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Icons</h4>
          <div className="flex gap-3 md:gap-4 flex-wrap">
            {colors.map((color) => (
              <div className={cn('size-8 lg:size-10 rounded-full flex items-center justify-center text-neutral-0', color)}>
                <i className="las la-user-circle text-2xl"></i>
              </div>
            ))}
          </div>
        </div>

        {/* <!-- Grouped --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Grouped</h4>
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex items-center">
              <img className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-2.png" alt="" />
              <img className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-3.png" alt="" />
              <img className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2" src="/images/avatar/avatar-4.png" alt="" />
              <div className="size-6 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2 bg-primary-300 font-semibold text-neutral-0 text-xs flex items-center justify-center">9+</div>
            </div>
            <div className="flex items-center">
              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2.5" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2.5" src="/images/avatar/avatar-2.png" alt="" />
              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2.5" src="/images/avatar/avatar-3.png" alt="" />
              <img className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2.5" src="/images/avatar/avatar-4.png" alt="" />
              <div className="size-8 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-2.5 bg-primary-300 font-semibold text-neutral-0 text-xs flex items-center justify-center">9+</div>
            </div>
            <div className="flex items-center">
              <img className="size-10 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-10 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-2.png" alt="" />
              <img className="size-10 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-3.png" alt="" />
              <img className="size-10 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3" src="/images/avatar/avatar-4.png" alt="" />
              <div className="size-10 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3 bg-primary-300 font-semibold text-neutral-0 m-text flex items-center justify-center">9+</div>
            </div>
            <div className="flex items-center">
              <img className="size-12 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3.5" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-12 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3.5" src="/images/avatar/avatar-2.png" alt="" />
              <img className="size-12 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3.5" src="/images/avatar/avatar-3.png" alt="" />
              <img className="size-12 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3.5" src="/images/avatar/avatar-4.png" alt="" />
              <div className="size-12 rounded-full border border-neutral-0 dark:border-neutral-500 -mr-3.5 bg-primary-300 font-semibold text-neutral-0 m-text flex items-center justify-center">9+</div>
            </div>
            <div className="flex items-center">
              <img className="size-[60px] rounded-full border border-neutral-0 dark:border-neutral-500 -mr-4" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-[60px] rounded-full border border-neutral-0 dark:border-neutral-500 -mr-4" src="/images/avatar/avatar-2.png" alt="" />
              <img className="size-[60px] rounded-full border border-neutral-0 dark:border-neutral-500 -mr-4" src="/images/avatar/avatar-3.png" alt="" />
              <img className="size-[60px] rounded-full border border-neutral-0 dark:border-neutral-500 -mr-4" src="/images/avatar/avatar-4.png" alt="" />
              <div className="size-[60px] rounded-full border border-neutral-0 dark:border-neutral-500 -mr-4 bg-primary-300 font-semibold text-neutral-0 l-text flex items-center justify-center">9+</div>
            </div>
          </div>
        </div>

        {/* <!-- Letter --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Letter</h4>
          <div className="flex gap-3 md:gap-4 flex-wrap">
            {letterColors.map(({ background, letter }) => (
              <div className={cn('size-8 lg:size-10 rounded-full flex items-center justify-center text-neutral-0', background)}>
                <h5 className="text-neutral-0">{letter}</h5>
              </div>
            ))}
          </div>
        </div>
        {/* <!-- variants --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Variant</h4>
          <div className="flex gap-3 md:gap-4 flex-wrap">
            <div className="size-8 lg:size-10 rounded-full flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
            <div className="size-8 lg:size-10 rounded-2xl flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
            <div className="size-8 lg:size-10 rounded-xl flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
            <div className="size-8 lg:size-10 rounded-lg flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
            <div className="size-8 lg:size-10 rounded flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
            <div className="size-8 lg:size-10 flex items-center justify-center bg-primary-300 text-neutral-0">
              <i className="las la-wallet text-2xl"></i>
            </div>
          </div>
        </div>
        {/* <!-- sizes --> */}
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Sizes</h4>
          <div className="flex gap-3 md:gap-4 lg:gap-6 xl:gap-8 flex-wrap">
            <div className="flex gap-3 sm:gap-4 lg:gap-6 xxl:gap-8 items-center flex-wrap justify-center">
              <img className="size-6 rounded-full" src="/images/avatar/avatar-1.png" alt="" />
              <img className="size-8 rounded-full" src="/images/avatar/avatar-big-2.png" alt="" />
              <img className="size-10 rounded-full" src="/images/avatar/avatar-big-3.png" alt="" />
              <img className="size-12 rounded-full" src="/images/avatar/avatar-big-4.png" alt="" />
              <img className="size-[60px] rounded-full" src="/images/avatar/avatar-big-5.png" alt="" />
              <img className="size-20 rounded-full" src="/images/avatar/avatar-big-6.png" alt="" />
            </div>
            <div className="flex gap-3 sm:gap-4 lg:gap-6 xxl:gap-8 items-center flex-wrap justify-center">
              <img className="size-[100px] rounded-full" src="/images/avatar/avatar-big-4.png" alt="" />
              <img className="size-[120px] rounded-full" src="/images/avatar/avatar-big-5.png" alt="" />
              <img className="size-[140px] rounded-full" src="/images/avatar/avatar-big-6.png" alt="" />
            </div>
            <div className="flex gap-3 sm:gap-4 lg:gap-6 xxl:gap-8 items-center flex-wrap justify-center">
              <img className="size-[160px] rounded-full" src="/images/avatar/avatar-big-5.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Avatar
