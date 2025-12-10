import BreadCrumb from '@/components/shared/BreadCrumb'

const Image = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Image" items={['Components', 'Image']} />
      <section className="white-box">
        <div className="flex flex-col gap-6">
          <div className="n20-box">
            <h4 className="bb-dashed-n40">List</h4>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-4.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-5.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-6.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-7.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-8.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-9.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-10.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <img src="/images/image/img-11.png" className="rounded-xl w-full" alt="" />
              </div>
            </div>
          </div>
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Aspect Ratio</h4>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">4/3</p>
                <img src="/images/image/img-15.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">3/4</p>
                <img src="/images/image/img-13.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">6/4</p>
                <img src="/images/image/img-1.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">4/6</p>
                <img src="/images/image/img-16.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">16/9</p>
                <img src="/images/image/img-12.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">9/16</p>
                <img src="/images/image/img-14.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">21/9</p>
                <img src="/images/image/img-19.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">9/21</p>
                <img src="/images/image/img-18.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">1/1</p>
                <img src="/images/image/img-2.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">1/2</p>
                <img src="/images/image/img-3.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">2/1</p>
                <img src="/images/image/img-17.png" className="rounded-xl w-full" alt="" />
              </div>
              <div className="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-3">
                <p className="l-text mb-4 font-medium">3/1</p>
                <img src="/images/image/img-20.png" className="rounded-xl w-full" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Image
