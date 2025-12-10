const TopArtists = () => {
  return (
    <div className="white-box">
      <div className="bb-dashed-n30 flex justify-between items-center">
        <h4>Top Artists</h4>
        <a className="flex items-center gap-2 text-primary-300 h6" href="#">
          See All <i className="las la-arrow-right"></i>
        </a>
      </div>
      <div className="flex flex-wrap gap-4 xxxl:gap-6 4xl:gap-8 text-center justify-center xxxl:justify-between">
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-2.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Wade Warren</p>
          <p className="s-text">Latin Singers</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-3.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Robert Fox</p>
          <p className="s-text">Pop Singers</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-4.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Annette Black</p>
          <p className="s-text">Jazz Singers</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-5.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Kathryn Murphy</p>
          <p className="s-text">Pop Singers</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-6.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Dianne Russell</p>
          <p className="s-text">Rock Singers</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative mb-5">
            <img src="/images/users/user-s-1.png" width="80" height="80" className="rounded-full" alt="" />
            <span className="size-5 f-center text-xs bg-success-300 rounded-full text-neutral-0 border border-neutral-0 absolute right-0 bottom-0">
              <i className="las la-check"></i>
            </span>
          </div>
          <p className="l-text font-medium mb-1">Albert Flores</p>
          <p className="s-text">Folk Singers</p>
        </div>
      </div>
    </div>
  )
}

export default TopArtists
