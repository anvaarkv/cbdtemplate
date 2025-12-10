const TopAuthors = () => {
  const authorsData = [
    {
      name: 'Wade Warren',
      image: '/images/users/user-s-1.png',
      likes: '5.6k',
      trophyColor: 'text-primary-300',
      badgeColor: 'bg-primary-300',
      rank: 1
    },
    {
      name: 'Kristin Walter',
      image: '/images/users/user-s-2.png',
      likes: '5.6k',
      trophyColor: 'text-secondary-300',
      badgeColor: 'bg-secondary-300',
      rank: 2
    },
    {
      name: 'Guy Hawkins',
      image: '/images/users/user-s-3.png',
      likes: '5.6k',
      trophyColor: 'text-info-300',
      badgeColor: 'bg-info-300',
      rank: 3
    },
    {
      name: 'Ralph Edwards',
      image: '/images/users/user-s-5.png',
      likes: '5.6k',
      trophyColor: 'text-warning-300',
      badgeColor: 'bg-warning-300',
      rank: 4
    },
    {
      name: 'Cody Fisher',
      image: '/images/users/user-s-6.png',
      likes: '5.6k',
      trophyColor: 'text-error-300',
      badgeColor: 'bg-error-300',
      rank: 5
    }
  ]

  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Top Authors</h4>
      <div className="flex flex-col gap-6 xxl:gap-7">
        {authorsData.map((author, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="flex gap-4 xxl:gap-6 items-center">
              <img src={author.image} className="rounded-full size-10 xxl:size-14" alt="" />
              <div className="flex flex-col gap-1">
                <p className="l-text font-medium">{author.name}</p>
                <p className="flex items-center gap-1">
                  <i className="las la-heart text-xl"></i>
                  <span className="s-text">{author.likes}</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <span className="size-9 lg:size-14 rounded-full border border-neutral-40 bg-neutral-20 dark:bg-neutral-903 dark:border-neutral-500 f-center">
                <i className={`las la-trophy text-2xl lg:text-4xl ${author.trophyColor}`}></i>
              </span>
              <span className={`size-5 rounded-full f-center text-neutral-0 absolute text-xs -top-1 -right-1 ${author.badgeColor}`}>{author.rank}</span>
            </div>
          </div>
        ))}
      </div>
      <a href="#" className="text-primary-300 h6 flex items-center gap-2 mt-3">
        See All <i className="las la-arrow-right text-lg"></i>
      </a>
    </div>
  )
}

export default TopAuthors
