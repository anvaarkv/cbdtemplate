const RecentNews = () => {
  const newsItems = [
    {
      image: '/images/product-1.png',
      title: 'My Adventures in Fashion (and Mishaps)',
      description: 'Join us as we explore the fascinating world of [topic] and answer your burning questions.',
      time: '28 minutes ago'
    },
    {
      image: '/images/product-2.png',
      title: 'Tech Fails and Funny Fixes',
      description: "In this blog post, we'll delve into the latest trends in [topic] and provide you with practical tips to [benefit].",
      time: '28 minutes ago'
    },
    {
      image: '/images/product-3.png',
      title: 'Travel with Laughs: Lighthearted Adventures',
      description: 'Get ready to laugh along as I share my hilarious [experiences/mishaps] in [topic].',
      time: '1 day ago'
    },
    {
      image: '/images/product-4.png',
      title: 'Growing Together: Personal Development Blog',
      description: "We've all been there, so let's embrace the funny side of [topic] together.",
      time: '3 days ago'
    },
    {
      image: '/images/product-5.png',
      title: 'Wanderlust: Travel Tips and Tales',
      description: 'Welcome to my little corner of the internet, where I share my [experiences/thoughts/perspectives] on [topic].',
      time: '4 days ago'
    },
    {
      image: '/images/product-3.png',
      title: 'The Culinary Journey',
      description: "I'm on a journey of [goal/discovery] and I'd love to take you along for the ride!",
      time: '7 days ago'
    }
  ]

  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <h4 className="bb-dashed-n30">Recent News</h4>
      <div className="flex flex-col gap-6 xxl:gap-8 w-full">
        {newsItems.map((item, index) => (
          <div key={index} className="flex justify-between items-center w-full gap-3 flex-wrap">
            <div className="flex items-start gap-4 xxl:gap-6">
              <img src={item.image} className="rounded-lg size-10 xl:size-[60px] object-cover object-center" alt="" />
              <div>
                <p className="l-text mb-2 font-medium">{item.title}</p>
                <p className="s-text">{item.description}</p>
              </div>
            </div>
            <p className="text-xs shrink-0 xxl:m-text">{item.time}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentNews
