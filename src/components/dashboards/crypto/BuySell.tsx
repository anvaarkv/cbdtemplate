import VerticalOptions from '@/components/shared/VerticalOptions'
import { useState } from 'react'

const BuySell = () => {
  const [type, setType] = useState<'buy' | 'sell'>('buy')
  const [flip, setFlip] = useState(false)
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <div className="bb-dashed-n30 mb-4 flex items-center justify-between pb-4 lg:mb-6 lg:pb-6">
        <div className="flex rounded-lg border border-neutral-30 dark:border-neutral-500 bg-primary-5">
          <button onClick={() => setType('buy')} className={`px-4 py-2 rounded-lg ${type === 'buy' ? 'bg-primary-300 text-neutral-0' : 'bg-transparent'}`}>
            Buy
          </button>
          <button onClick={() => setType('sell')} className={`px-4 py-2 rounded-lg ${type === 'sell' ? 'bg-primary-300 text-neutral-0' : 'bg-transparent'}`}>
            Sell
          </button>
        </div>
        <VerticalOptions />
      </div>
      <div className="bb-dashed-n30 mb-4 flex flex-col pb-4 lg:mb-6 lg:pb-6">
        <div className={`primary5-box spend border border-n30 bg-primary/5 dark:border-n500 dark:bg-bg3 xl:p-3 xxl:p-4 ${flip ? 'order-3' : 'order-1'}`}>
          <div className="bb-dashed-n30 mb-4 flex items-center justify-between gap-3 pb-4 text-sm">
            <p>Spend</p>
            <p>Balance : 10,000 USD</p>
          </div>
          <div className="flex items-center justify-between gap-4 text-xl font-medium">
            <input type="number" className="w-20 border-none bg-transparent p-0" placeholder="0.00" />
            <div className="shrink-0 flex gap-2 items-center">
              <img src="/images/btc.png" width="28" alt="" />
              <p className="font-medium xl-text">BTC</p>
            </div>
          </div>
        </div>
        <button onClick={() => setFlip(!flip)} className="relative z-[2] order-2 -my-4 text-xl text-primary-300 self-center rounded-lg border border-n30 bg-neutral-0 size-12 f-center text-primary dark:border-neutral-500 dark:bg-neutral-904">
          <i className="las la-exchange-alt rotate-90"></i>
        </button>
        <div className={`primary5-box receive border border-n30 bg-primary/5 dark:border-n500 dark:bg-bg3 xl:p-3 xxl:p-4 ${flip ? 'order-1' : 'order-3'}`}>
          <div className="bb-dashed-n30 mb-4 flex items-center justify-between gap-3 pb-4 text-sm">
            <p>Receive</p>
            <p>Balance : 10,000 USD</p>
          </div>
          <div className="flex items-center justify-between gap-4 text-xl font-medium">
            <input type="number" className="w-20 border-none bg-transparent p-0" placeholder="0.00" />
            <div className="shrink-0 flex gap-2 items-center">
              <img src="/images/ada.png" width="28" alt="" />
              <p className="font-medium xl-text">ADA</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-6 text-lg font-medium">Payment Method</p>
        <div className="mb-6 flex items-center gap-4 rounded-lg border border-dashed border-primary bg-primary-50 dark:border-neutral-500 p-3 lg:mb-8">
          <img src="/images/card.png" width="60" height="40" alt="card" />
          <div>
            <p className="mb-1 font-medium">John Snow - Metal</p>
            <span className="text-xs">**4291 - Exp: 12/26</span>
          </div>
        </div>
        <a href="#" className="btn-primary flex w-full justify-center">
          {' '}
          Buy{' '}
        </a>
      </div>
    </div>
  )
}

export default BuySell
