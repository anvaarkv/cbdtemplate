const UploadBox = () => {
  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Upload Box</h4>
      <div className="flex gap-4 lg:gap-6 items-start">
        <div className="size-32 rounded-lg bg-neutral-20 flex items-center justify-center dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
          <input type="file" id="upload-box-one" className="sr-only" />
          <label htmlFor="upload-box-one" className="cursor-pointer">
            <i className="la la-cloud-upload-alt text-6xl p-5 text-neutral-100"></i>
          </label>
        </div>
        <div className="grow rounded-lg bg-neutral-20 flex items-center justify-center dark:bg-neutral-903 border border-neutral-30 dark:border-neutral-500">
          <input type="file" id="upload-box-two" className="sr-only" />
          <label htmlFor="upload-box-two" className="cursor-pointer flex flex-col items-center justify-center gap-4 py-10 lg:py-14">
            <i className="la la-cloud-upload-alt text-6xl text-neutral-100"></i>
            <span>Upload File</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default UploadBox
