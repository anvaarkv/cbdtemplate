import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const Multifile = () => {
  const [myFiles, setMyFiles] = useState<any>([])

  const onDrop = useCallback(
    (acceptedFiles: any) => {
      setMyFiles([...myFiles, ...acceptedFiles])
    },
    [myFiles]
  )

  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({ onDrop })

  const getFileIconClass = (fileType: any) => {
    switch (fileType) {
      case 'application/pdf':
        return 'la-file-pdf'
      case 'application/x-zip-compressed':
        return 'la-file-archive'
      case 'image/png':
      case 'image/jpg':
      case 'image/jpeg':
      case 'image/svg+xml':
        return 'la-file-image'
      // Add more cases for other file types as needed
      default:
        return 'la-file'
    }
  }

  const formatFileSize = (sizeInBytes: number) => {
    const mb = (sizeInBytes / (1024 * 1024)).toFixed(2)
    return `${mb} MB`
  }

  const removeFile = (file: any) => () => {
    const newFiles = myFiles.filter((f: any) => f !== file)
    setMyFiles(newFiles)
  }

  const files = myFiles.map((file: any) => (
    <div key={file.path} className="dz-preview dz-file-preview flex justify-between items-center p-2 my-2 rounded-lg border border-neutral-30 dark:border-r-neutral-500">
      <div className="dz-details flex justify-between items-center gap-5">
        <div className="size-12 text-2xl flex justify-center items-center rounded-md text-neutral-0 bg-primary-300">
          <i className={`las ${getFileIconClass(file.type)}`} />
        </div>
        <div>
          <div className="dz-filename not-italic">
            <p className="text-sm font-medium mb-2">{file.name}</p>
          </div>
          <div className="dz-size text-xs not-italic">{formatFileSize(file.size)}</div>
        </div>
      </div>
      <button onClick={removeFile(file)} className="hover:bg-neutral-30 size-7 mr-3 rounded-full duration-300 flex items-center justify-center">
        <i className="las la-times text-lg"></i>
      </button>
    </div>
  ))

  return (
    <div className="white-box">
      <div className="flex items-center justify-between bb-dashed-n30">
        <h4>Upload Multi File</h4>
        <label htmlFor="switch14" className="switch flex justify-center">
          <input id="switch14" type="checkbox" defaultChecked />
          <span className="inner primary"></span>
          Thumbnail
        </label>
      </div>
      <form action="#" id="multi-file" {...getRootProps({ className: 'dropzone' })}>
        <div className="flex flex-col items-center text-center clickable-multi cursor-pointer n20-box lg:p-10 xl:p-[60px]">
          <input type="file" {...getInputProps()} />
          <img src="/images/multi-file.png" className="mb-6 lg:mb-10" alt="" />
          <h5 className="font-semibold mb-4">Drop or Select file</h5>
          <p>
            Drop files here or click <span className="text-primary-300">Browse</span> through your machine
          </p>
        </div>
      </form>
      {files}
    </div>
  )
}

export default Multifile
