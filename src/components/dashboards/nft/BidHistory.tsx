const BidHistory = () => {
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4">
      <div className="white-box">
        <div className="bb-dashed-n30 flex justify-between items-center">
          <h4>History of Bids</h4>
          <a className="flex items-center gap-2 text-primary-300 h6" href="#">
            See All <i className="las la-arrow-right"></i>
          </a>
        </div>
        <div className="space-y-4 xl:space-y-6 xxl:space-y-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-5.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">Jane Cooper</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-4.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">Esther Holden</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-3.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">Ralph Ford</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-2.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">History of Bids</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-1.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">Robert Fox</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img src="/images/users/user-s-6.png" className="rounded-full" width="56" height="56" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">Savannah Simmons</p>
                <p className="s-text">@demo.dE1</p>
              </div>
            </div>
            <p className="l-text font-medium">174.36 ETH</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BidHistory
