import BreadCrumb from '@/components/shared/BreadCrumb'

const Shadows = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Shadows" items={['Pages', 'Shadows']} />

      <section className="white-box">
        <div className="flex flex-col gap-10 lg:gap-[60px]">
          {/* <!-- system shadows --> */}
          <div className="n20-box">
            <h3 className="bb-dashed-n40">System</h3>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="bg-neutral-0 shadow-1 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#1</p>
              </div>
              <div className="bg-neutral-0 shadow-2 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#2</p>
              </div>
              <div className="bg-neutral-0 shadow-3 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#3</p>
              </div>
              <div className="bg-neutral-0 shadow-4 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#4</p>
              </div>
              <div className="bg-neutral-0 shadow-5 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#5</p>
              </div>
              <div className="bg-neutral-0 shadow-6 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#6</p>
              </div>
              <div className="bg-neutral-0 shadow-7 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#7</p>
              </div>
              <div className="bg-neutral-0 shadow-8 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#8</p>
              </div>
              <div className="bg-neutral-0 shadow-9 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#9</p>
              </div>
              <div className="bg-neutral-0 shadow-10 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#10</p>
              </div>
              <div className="bg-neutral-0 shadow-11 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#11</p>
              </div>
              <div className="bg-neutral-0 shadow-12 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#12</p>
              </div>
              <div className="bg-neutral-0 shadow-13 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#13</p>
              </div>
              <div className="bg-neutral-0 shadow-14 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#14</p>
              </div>
              <div className="bg-neutral-0 shadow-15 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#15</p>
              </div>
              <div className="bg-neutral-0 shadow-16 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#16</p>
              </div>
              <div className="bg-neutral-0 shadow-17 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#17</p>
              </div>
              <div className="bg-neutral-0 shadow-18 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#18</p>
              </div>
            </div>
          </div>
          {/* <!-- custom shadows --> */}
          <div className="n20-box">
            <h3 className="bb-dashed-n40">Customs</h3>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="bg-neutral-0 shadow-custom-1 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#1</p>
              </div>
              <div className="bg-neutral-0 shadow-custom-2 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#2</p>
              </div>
              <div className="bg-neutral-0 shadow-custom-3 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#3</p>
              </div>
              <div className="bg-neutral-0 shadow-custom-4 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#4</p>
              </div>
              <div className="bg-neutral-0 shadow-custom-5 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#5</p>
              </div>
              <div className="bg-neutral-0 shadow-custom-6 dark:bg-neutral-904 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text">Shadow</p>
                <p className="l-text">#6</p>
              </div>
            </div>
          </div>
          {/* <!-- colored shadows --> */}
          <div className="n20-box">
            <h3 className="bb-dashed-n40">Colors</h3>
            <div className="grid grid-cols-12 gap-4 lg:gap-6">
              <div className="bg-primary-300 shadow-primary text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Primary</p>
              </div>
              <div className="bg-secondary-300 shadow-secondary text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Secondary</p>
              </div>
              <div className="bg-info-300 shadow-info text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Info</p>
              </div>
              <div className="bg-success-300 shadow-success text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Success</p>
              </div>
              <div className="bg-warning-300 shadow-warning text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Warning</p>
              </div>
              <div className="bg-error-300 shadow-error text-neutral-20 p-6 rounded-xl text-center col-span-6 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <p className="l-text text-neutral-20">Error</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Shadows
