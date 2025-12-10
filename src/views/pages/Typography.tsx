import BreadCrumb from '@/components/shared/BreadCrumb'
import SectionDivider from '@/components/shared/SectionDivider'

const Typography = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Typography" items={['Pages', 'Typography']} />
      <section className="white-box">
        <div className="container">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 sm:col-span-4">
              <h4>Display Title</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h2 className="display-1 mb-4">Display 1</h2>
                <p>Size: 80 / Height: 96 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h2 className="display-2 mb-4">Display 2</h2>
                <p>Size: 72 / Height: 86 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h2 className="display-3 mb-4">Display 3</h2>
                <p>Size: 64 / Height: 77 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h2 className="display-4 mb-4">Display 4</h2>
                <p>Size: 56 / Height: 67 / Weight: 700</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- Heading font size --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>Heading Title</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h1 className="mb-4">Heading H1</h1>
                <p>Size: 48 / Height: 58 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h2 className="mb-4">Heading H2</h2>
                <p>Size: 40 / Height: 48 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h3 className="mb-4">Heading H3</h3>
                <p>Size: 64 / Height: 77 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h4 className="mb-4">Heading H4</h4>
                <p>Size: 24 / Height: 31 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4">Heading H5</h5>
                <p>Size: 20 / Height: 26 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h6 className="mb-4">Heading H6</h6>
                <p>Size: 16 / Height: 21 / Weight: 600</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- Lead text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>Lead Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 lead-text font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 24 / Height: 36 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 lead-text font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 24 / Height: 36 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 lead-text font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 24 / Height: 36 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 lead-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 24 / Height: 36 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- XL text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>XL Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 xl-text font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 20 / Height: 30 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 xl-text font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 20 / Height: 30 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 xl-text font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 20 / Height: 30 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 xl-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 20 / Height: 30 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- L text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>L Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 l-text font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 18 / Height: 27 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 l-text font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 18 / Height: 27 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 l-text font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 18 / Height: 27 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 l-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 18 / Height: 27 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- M text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>M Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 m-text font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 16 / Height: 24 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 m-text font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 16 / Height: 24 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 m-text font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 16 / Height: 24 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 m-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 16 / Height: 24 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- S text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>S Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 s-text font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 14 / Height: 21 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 s-text font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 14 / Height: 21 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 s-text font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 14 / Height: 21 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 s-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 14 / Height: 21 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- XS text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>XS Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 text-xs font-bold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 12 / Height: 18 / Weight: 700</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 text-xs font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 12 / Height: 18 / Weight: 600</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 text-xs font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 12 / Height: 18 / Weight: 500</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <p className="mb-4 text-xs">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p>Size: 12 / Height: 18 / Weight: 400</p>
              </div>
            </div>
          </div>
          {/* <!-- section divider line  --> */}
          <SectionDivider />
          {/* <!-- XS text --> */}
          <div className="grid grid-cols-12 gap-6 pt-14 lg:pt-28">
            <div className="col-span-12 sm:col-span-4">
              <h4>Colors Text</h4>
            </div>
            <div className="col-span-12 sm:col-span-8 flex flex-col gap-4 md:gap-6">
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-primary-300">Primary</h5>
                <p className="m-text dark:text-primary-300 text-primary-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-secondary-300">Secondary</h5>
                <p className="m-text dark:text-secondary-300 text-secondary-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-info-300">Info</h5>
                <p className="m-text dark:text-info-300 text-info-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-success-300">Success</h5>
                <p className="m-text dark:text-success-300 text-success-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-warning-300">Warning</h5>
                <p className="m-text dark:text-warning-300 text-warning-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
              <div className="bg-neutral-20 dark:bg-neutral-903 rounded-xl p-4 sm:p-6 lg:px-10 lg:py-8">
                <h5 className="mb-4 font-semibold text-error-300">Error</h5>
                <p className="m-text dark:text-error-300 text-error-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Typography
