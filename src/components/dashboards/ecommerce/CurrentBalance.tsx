const CurrentBalance = () => {
  return (
    <div className="col-span-12 lg:col-span-4 white-box">
      <p className="m-text font-medium mb-2">Current Balance</p>
      <h4 className="bb-dashed-n30">$236,254.00</h4>
      <ul className="flex flex-col gap-3 mb-6 xxl:mb-8">
        <li className="flex justify-between items-center">
          <span>Order Total</span>
          <span className="m-text font-medium">$236,254</span>
        </li>
        <li className="flex justify-between items-center">
          <span>Earning</span>
          <span className="m-text font-medium">$136,254</span>
        </li>
        <li className="flex justify-between items-center">
          <span>Sales Profit</span>
          <span className="m-text font-medium">$66,254</span>
        </li>
        <li className="flex justify-between items-center">
          <span>Refunded</span>
          <span className="m-text font-medium">$38,254</span>
        </li>
      </ul>
      <div className="flex gap-4 xxl:gap-6">
        <button className="btn-primary w-full">Transfer</button>
        <button className="btn-warning w-full">Request</button>
      </div>
    </div>
  )
}

export default CurrentBalance
