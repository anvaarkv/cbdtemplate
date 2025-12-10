import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'
import { cn } from '@/utils/cn'
import { Box, Tab, Tabs, tabsClasses } from '@mui/material'
import { useState } from 'react'

const TabsPage = () => {
  const [tab1, setTab1] = useState('one')
  const [tab2, setTab2] = useState('one')
  const [value, setValue] = useState(0)
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Tabs" items={['Components', 'Tabs']} />
      <section className="white-box">
        <div className="space-y-4 xxl:space-y-6">
          {/* <!-- Text --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Text</h4>
            <CodeHighlight>
              <div>
                <div className="flex gap-4 md:gap-6 xl:gap-8">
                  <button onClick={() => setTab1('one')} className={cn('border-b pb-1 font-medium', tab1 == 'one' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    Item One
                  </button>
                  <button onClick={() => setTab1('two')} className={cn('border-b pb-1 font-medium', tab1 == 'two' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    Item Two
                  </button>
                  <button onClick={() => setTab1('three')} className={cn('border-b pb-1 font-medium', tab1 == 'three' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    Item Three
                  </button>
                </div>
                {tab1 == 'one' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item One</p>
                    </div>
                  </div>
                )}
                {tab1 == 'two' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item Two</p>
                    </div>
                  </div>
                )}
                {tab1 == 'three' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item Three</p>
                    </div>
                  </div>
                )}
              </div>
              {`<div>
  <div className="flex gap-4 md:gap-6 xl:gap-8">
    <button onClick={() => setTab1('one')} className={cn('border-b pb-1 font-medium', tab1 == 'one' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      Item One
    </button>
    <button onClick={() => setTab1('two')} className={cn('border-b pb-1 font-medium', tab1 == 'two' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      Item Two
    </button>
    <button onClick={() => setTab1('three')} className={cn('border-b pb-1 font-medium', tab1 == 'three' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      Item Three
    </button>
  </div>
  {tab1 == 'one' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item One</p>
      </div>
    </div>
  )}
  {tab1 == 'two' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item Two</p>
      </div>
    </div>
  )}
  {tab1 == 'three' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item Three</p>
      </div>
    </div>
  )}
</div>`}
            </CodeHighlight>
          </div>
          {/* <!-- Icon --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Icon</h4>
            <CodeHighlight>
              <div>
                <div className="flex gap-4 md:gap-6 xl:gap-8">
                  <button onClick={() => setTab2('one')} className={cn('border-b pb-1 font-medium', tab2 == 'one' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    <i className="las la-phone text-2xl"></i>
                  </button>
                  <button onClick={() => setTab2('two')} className={cn('border-b pb-1 font-medium', tab2 == 'two' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    <i className="lar la-heart text-2xl"></i>
                  </button>
                  <button onClick={() => setTab2('three')} className={cn('border-b pb-1 font-medium', tab2 == 'three' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
                    <i className="las la-headphones text-2xl"></i>
                  </button>
                </div>
                {tab2 == 'one' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item One</p>
                    </div>
                  </div>
                )}
                {tab2 == 'two' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item Two</p>
                    </div>
                  </div>
                )}
                {tab2 == 'three' && (
                  <div className="mt-6">
                    <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
                      <p>Item Three</p>
                    </div>
                  </div>
                )}
              </div>
              {`<div>
  <div className="flex gap-4 md:gap-6 xl:gap-8">
    <button onClick={() => setTab2('one')} className={cn('border-b pb-1 font-medium', tab2 == 'one' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      <i className="las la-phone text-2xl"></i>
    </button>
    <button onClick={() => setTab2('two')} className={cn('border-b pb-1 font-medium', tab2 == 'two' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      <i className="lar la-heart text-2xl"></i>
    </button>
    <button onClick={() => setTab2('three')} className={cn('border-b pb-1 font-medium', tab2 == 'three' ? 'border-neutral-900 dark:border-neutral-30' : 'border-transparent text-neutral-500 dark:text-neutral-40')}>
      <i className="las la-headphones text-2xl"></i>
    </button>
  </div>
  {tab2 == 'one' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item One</p>
      </div>
    </div>
  )}
  {tab2 == 'two' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item Two</p>
      </div>
    </div>
  )}
  {tab2 == 'three' && (
    <div className="mt-6">
      <div className="rounded-2xl border border-neutral-30 bg-neutral-0 px-6 py-4 dark:border-neutral-500 dark:bg-neutral-904">
        <p>Item Three</p>
      </div>
    </div>
  )}
</div>`}
            </CodeHighlight>
          </div>
          {/* // <!-- Scrollable --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Scrollable</h4>

            <Box
              sx={{
                flexGrow: 1,
                maxWidth: { xs: 320, sm: 480 },
                bgcolor: 'background.paper'
              }}
            >
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons
                aria-label="visible arrows tabs example"
                sx={{
                  [`& .${tabsClasses.scrollButtons}`]: {
                    '&.Mui-disabled': { opacity: 0.3 }
                  }
                }}
              >
                <Tab label="Item One" />
                <Tab label="Item Two" />
                <Tab label="Item Three" />
                <Tab label="Item Four" />
                <Tab label="Item Five" />
                <Tab label="Item Six" />
                <Tab label="Item Seven" />
              </Tabs>
            </Box>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TabsPage
