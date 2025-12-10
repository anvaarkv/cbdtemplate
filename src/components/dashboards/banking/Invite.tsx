const Invite = () => {
  return (
    <div className="col-span-12 xl:col-span-5 xxl:col-span-4 relative after:bg-warning-300/60 after:w-full after:h-[75%] after:absolute after:bottom-0 after:left-0 after:rounded-xl">
      <img src="/images/invite-friend.png" className="pt-8 px-8 mb-10 relative z-[2]" alt="" />
      <div className="p-4 lg:p-6 xxl:p-10 relative z-[2]">
        <div className="flex justify-between items-center mb-4">
          <h4>Invite friends and earn</h4>
          <h2>$50</h2>
        </div>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
        <form className="w-full rounded-full bg-neutral-20 dark:bg-neutral-903 border mt-7 xl:mt-10 border-neutral-40 dark:border-neutral-500 p-1 flex">
          <input type="text" className="px-4 py-2 w-full bg-transparent" placeholder="Enter Your Email..." />
          <button className="size-10 shrink-0 rounded-full bg-primary-300 text-neutral-0 f-center">
            <i className="las la-arrow-right text-xl"></i>
          </button>
        </form>
      </div>
    </div>
  )
}

export default Invite
