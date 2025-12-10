const TopInstalled = () => {
  const topInstalledData = [
    {
      country: 'France',
      flag: '/images/flag/flag-sm-1.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'Argentina',
      flag: '/images/flag/flag-sm-2.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'China',
      flag: '/images/flag/flag-sm-3.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'USA',
      flag: '/images/flag/flag-sm-4.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'Bangladesh',
      flag: '/images/flag/flag-sm-5.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'United Kingdom',
      flag: '/images/flag/flag-sm-6.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    },
    {
      country: 'China',
      flag: '/images/flag/flag-sm-3.png',
      android: '6.98k',
      apple: '1.98k',
      windows: '4.98k'
    }
  ]

  return (
    <div className="col-span-12 lg:col-span-7 xxl:col-span-8 white-box">
      <h4 className="bb-dashed-n30">Top Installed Countries</h4>
      <div className="checkboxes-container overflow-x-auto">
        <table className="w-full whitespace-nowrap">
          <tbody>
            {topInstalledData.map((item, index) => (
              <tr key={index} className="border-b border-neutral-30 bg-neutral-0 duration-300 hover:bg-neutral-20 dark:border-neutral-500 dark:bg-neutral-904 dark:hover:bg-neutral-903">
                <td className="px-6 py-3 lg:py-5'">
                  <div className="flex items-center gap-2">
                    <img src={item.flag} className="rounded-full" alt="" />
                    <span>{item.country}</span>
                  </div>
                </td>
                <td className="px-6 py-3 lg:py-5'">
                  <div className="flex items-center gap-2">
                    <span className="size-8 bg-neutral-20 dark:bg-neutral-903 rounded-lg border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className="lab la-android text-2xl"></i>
                    </span>
                    <span className="m-text font-medium">{item.android}</span>
                  </div>
                </td>
                <td className="px-6 py-3 lg:py-5'">
                  <div className="flex items-center gap-2">
                    <span className="size-8 bg-neutral-20 dark:bg-neutral-903 rounded-lg border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className="lab la-apple text-2xl"></i>
                    </span>
                    <span className="m-text font-medium">{item.apple}</span>
                  </div>
                </td>
                <td className="px-6 py-3 lg:py-5'">
                  <div className="flex items-center gap-2">
                    <span className="size-8 bg-neutral-20 dark:bg-neutral-903 rounded-lg border border-neutral-40 dark:border-neutral-500 f-center">
                      <i className="lab la-windows text-2xl"></i>
                    </span>
                    <span className="m-text font-medium">{item.windows}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between gap-5 mt-6">
          <div className="flex gap-4 items-center justify-center">
            <p>Rows per page :</p>
            <select name="rows2" id="rows2" className="bg-transparent">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
          <div className="f-center gap-4">
            <p>1-10 of 100</p>
            <button>
              <i className="las la-angle-left text-xl rtl:rotate-180"></i>
            </button>{' '}
            <button>
              <i className="las la-angle-right text-xl rtl:rotate-180"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopInstalled
