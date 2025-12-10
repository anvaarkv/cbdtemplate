import VerticalOptions from '@/components/shared/VerticalOptions'

const Recommended = () => {
  return (
    <div className="col-span-12 lg:col-span-6 xxxl:col-span-4 white-box">
      <div className="bb-dashed-primary flex justify-between items-center">
        <h4>Recommended Album</h4>
        <VerticalOptions />
      </div>
      <div className="space-y-5 xxl:space-y-8 max-h-[745px] overflow-y-auto">
        <a className="flex" href="#">
          <img src="/images/album-1.png" className="rounded-xl" alt="" />
        </a>
        <a className="flex" href="#">
          <img src="/images/album-2.png" className="rounded-xl" alt="" />
        </a>
        <a className="flex" href="#">
          <img src="/images/album-3.png" className="rounded-xl" alt="" />
        </a>
        <a className="flex" href="#">
          <img src="/images/album-2.png" className="rounded-xl" alt="" />
        </a>
        <a className="flex" href="#">
          <img src="/images/album-3.png" className="rounded-xl" alt="" />
        </a>
      </div>
    </div>
  )
}

export default Recommended
