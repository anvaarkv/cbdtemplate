const UploadFile = () => {
  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Upload File</h4>
      <form action="#" className="single-file">
        <div className="flex flex-col items-center text-center clickable-single cursor-pointer bg-neutral-20 border border-neutral-30 dark:border-neutral-500 dark:bg-neutral-903 rounded-xl p-6 xxl:p-10">
          <img src="/images/single-file.png" className="mb-6" alt="" />
          <h5 className="font-semibold mb-4">Drop or Select file</h5>
          <p>
            Drop files here or click <span className="text-primary-300">Browse</span> through your machine
          </p>
        </div>
      </form>
    </div>
  )
}

export default UploadFile
