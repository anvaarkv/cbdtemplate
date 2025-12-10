const OrderTimeline = () => {
  return (
    <div className="col-span-12 lg:col-span-5 xxl:col-span-4 white-box">
      <h4 className="bb-dashed-n30">Order Timeline</h4>
      <div className="order-timeline flex w-full flex-col gap-10">
        <div className="right !w-[95%] primary">
          <p className="l-text font-medium mb-1">F2D89D0F-0007</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
        <div className="right !w-[95%] secondary">
          <p className="l-text font-medium mb-1">F2D89D0F-0008</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
        <div className="right !w-[95%] info">
          <p className="l-text font-medium mb-1">F2D89D0F-0009</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
        <div className="right !w-[95%] success">
          <p className="l-text font-medium mb-1">F2D89D0F-0010</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
        <div className="right !w-[95%] warning">
          <p className="l-text font-medium mb-1">F2D89D0F-0011</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
        <div className="right !w-[95%] error">
          <p className="l-text font-medium mb-1">F2D89D0F-0012</p>
          <p className="s-text">29 Feb 2024 9:11 AM</p>
        </div>
      </div>
    </div>
  )
}

export default OrderTimeline
