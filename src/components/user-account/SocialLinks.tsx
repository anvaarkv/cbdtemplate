const SocialLinks = () => {
  return (
    <form className="flex flex-col gap-4 xxl:gap-6">
      <div className="rounded-full border border-neutral-30 dark:border-neutral-500 py-3 xl:py-4 px-5 xl:px-6 flex gap-2">
        <i className="lab la-facebook-f text-lg"></i>
        <input type="text" className="w-full grow bg-transparent text-neutral-100" value="https://www.facebook.com/Softify" />
      </div>
      <div className="rounded-full border border-neutral-30 dark:border-neutral-500 py-3 xl:py-4 px-5 xl:px-6 flex gap-2">
        <i className="lab la-instagram text-lg"></i>
        <input type="text" className="w-full grow bg-transparent text-neutral-100" value="https://www.instagram.com/Softify" />
      </div>
      <div className="rounded-full border border-neutral-30 dark:border-neutral-500 py-3 xl:py-4 px-5 xl:px-6 flex gap-2">
        <i className="lab la-linkedin-in text-lg"></i>
        <input type="text" className="w-full grow bg-transparent text-neutral-100" value="https://www.linkedin.com/Softify" />
      </div>
      <div className="rounded-full border border-neutral-30 dark:border-neutral-500 py-3 xl:py-4 px-5 xl:px-6 flex gap-2">
        <i className="lab la-twitter text-lg"></i>
        <input type="text" className="w-full grow bg-transparent text-neutral-100" value="https://www.twitter.com/Softify" />
      </div>
      <div className="flex gap-4">
        <button className="btn-primary">Save Changes</button>
        <button className="btn-primary-outlined">Cancel</button>
      </div>
    </form>
  )
}

export default SocialLinks
