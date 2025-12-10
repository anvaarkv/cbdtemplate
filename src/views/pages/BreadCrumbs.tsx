import BreadCrumb from '@/components/shared/BreadCrumb'
import { Link } from 'react-router-dom'

const BreadCrumbs = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Breadcrumbs" items={['Pages', 'Breadcrumbs']} />
      <section className="white-box">
        <div className=" grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 lg:col-span-6">
            {/* <!-- Basic --> */}
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Text</h4>
              <ul className="flex gap-1 items-center">
                <li>
                  <Link to="/">Home </Link>
                </li>
                <li>/</li>
                <li>
                  <a href="#">Components </a>
                </li>
                <li>/</li>
                <li>
                  <span className="text-primary-300 font-medium"> Breadcrumbs </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Text With Icon</h4>
              <ul className="flex flex-wrap gap-1 items-center">
                <li>
                  <Link className="flex items-center gap-2" to="/">
                    <i className="las la-home text-2xl shrink-0"></i> <span>Home</span>
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <a className="flex items-center gap-2" href="">
                    <i className="las la-layer-group text-2xl shrink-0"></i> <span>Components</span>
                  </a>
                </li>
                <li>/</li>
                <li>
                  <span className="text-primary-300 flex items-center gap-2 font-medium">
                    <i className="las la-bell text-2xl shrink-0"></i> <span>Breadcrumbs</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-span-12">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Customized</h4>
              <ul className="flex flex-wrap gap-2 items-center">
                <li>
                  <Link className="flex items-center gap-2" to="/">
                    <i className="las la-home text-2xl shrink-0"></i> <span>Home</span>
                  </Link>
                </li>
                <li className="text-sm text-neutral-100">•</li>
                <li>
                  <a className="flex items-center gap-2" href="#">
                    <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 1</span>
                  </a>
                </li>
                <li className="text-sm text-neutral-100">•</li>
                <li>
                  <a className="flex items-center gap-2" href="#">
                    <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 2</span>
                  </a>
                </li>
                <li className="text-sm text-neutral-100">•</li>
                <li>
                  <a className="flex items-center gap-2" href="#">
                    <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 3</span>
                  </a>
                </li>
                <li className="text-sm text-neutral-100">•</li>
                <li>
                  <span className="flex items-center gap-2 text-primary-300 font-medium">
                    <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 4</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-span-12">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Heading</h4>
              <div className="flex flex-wrap gap-4 justify-between">
                <ul className="flex flex-wrap gap-2 items-center">
                  <li>
                    <Link className="flex items-center gap-2" to="/">
                      <i className="las la-home text-2xl shrink-0"></i> <span>Home</span>
                    </Link>
                  </li>
                  <li className="text-sm text-neutral-100">•</li>
                  <li>
                    <a className="flex items-center gap-2" href="#">
                      <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 1</span>
                    </a>
                  </li>
                  <li className="text-sm text-neutral-100">•</li>
                  <li>
                    <a className="flex items-center gap-2" href="#">
                      <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 2</span>
                    </a>
                  </li>
                  <li className="text-sm text-neutral-100">•</li>
                  <li>
                    <a className="flex items-center gap-2" href="#">
                      <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 3</span>
                    </a>
                  </li>
                  <li className="text-sm text-neutral-100">•</li>
                  <li>
                    <span className="flex items-center gap-2 text-primary-300 font-medium">
                      <i className="las la-layer-group text-2xl shrink-0"></i> <span>Link 4</span>
                    </span>
                  </li>
                </ul>
                <button className="btn-primary">
                  <i className="las la-plus-circle"></i>
                  <span>Add New</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BreadCrumbs
