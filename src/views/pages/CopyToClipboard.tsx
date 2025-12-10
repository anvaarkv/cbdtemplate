import BreadCrumb from '@/components/shared/BreadCrumb'
import { useSnackbar } from 'notistack'
import { useState } from 'react'

const CopyToClipboard = () => {
  const [clickCopy, setClickCopy] = useState('https://www.example.com')
  const { enqueueSnackbar } = useSnackbar()
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      enqueueSnackbar('Content copied to clipboard!', { variant: 'success' })
    } catch (err) {}
  }

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Copy To Clipboard" items={['Components', 'Copy To Clipboard']} />
      <section className="white-box">
        <div className=" grid grid-cols-12 gap-4 lg:gap-6">
          {/* <!-- On Change --> */}
          <div className="col-span-12 lg:col-span-6">
            <div className="rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xl:p-10">
              <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">On Change</h4>
              <div className="form-input">
                <input value={clickCopy} onChange={(e) => setClickCopy(e.target.value)} type="text" id="copyto-clip" placeholder="Textfield" />
                <label htmlFor="copyto-clip">Click Here</label>
                <span onClick={() => copyToClipboard(clickCopy)} className="absolute ltr:right-5 rtl:left-5 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full duration-300 hover:bg-neutral-40 dark:hover:bg-neutral-700">
                  <i className="las la-copy text-xl"></i>
                </span>
              </div>
              <p className="text-xs mt-2">Click and copy information</p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="rounded-xl border border-neutral-30 bg-neutral-0 p-3 dark:border-neutral-500 dark:bg-neutral-904 sm:p-4 md:p-6 xl:p-10">
              <h4 className="mb-4 border-b border-dashed border-neutral-40 pb-4 dark:border-neutral-500 lg:mb-6 lg:pb-6">On Double Click</h4>
              <div>
                <p
                  onDoubleClick={() => copyToClipboard('Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora totam similique dolor facilis nobis repellat ipsum deleniti assumenda ipsa reprehenderit, illum eveniet reiciendis incidunt expedita voluptas sed sequi est explicabo. Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem odio ex aspernatur')}
                  className="select-none cursor-copy"
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora totam similique dolor facilis nobis repellat ipsum deleniti assumenda ipsa reprehenderit, illum eveniet reiciendis incidunt expedita voluptas sed sequi est explicabo. Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem odio ex aspernatur ?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CopyToClipboard
