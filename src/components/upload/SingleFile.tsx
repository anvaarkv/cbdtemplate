import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const SingleFile = ({ onUpload }: { onUpload?: any }) => {
  const [myFiles, setMyFiles] = useState<any>([])

  const onDrop = useCallback(
    (acceptedFiles: any) => {
      setMyFiles([...myFiles, ...acceptedFiles])
    },
    [myFiles]
  )
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({ onDrop })
  const formatFileSize = (sizeInBytes: number) => {
    const mb = (sizeInBytes / (1024 * 1024)).toFixed(2)
    return `${mb} MB`
  }

  const removeFile = (file: any) => () => {
    const newFiles = myFiles.filter((f: any) => f !== file)
    setMyFiles(newFiles)
  }
  const files = myFiles.map((file: any) => (
    <div className="dz-preview dz-file-preview flex relative justify-center py-5 bg-neutral-20 h-[300px] dark:bg-neutral-903 items-center p-3 rounded-lg border border-neutral-30 dark:border-r-neutral-500 ">
      <div className="flex flex-col items-center">
        <img className="size-[180px] object-center object-cover rounded-full" src={URL.createObjectURL(file)} alt="" />
        <div className="text-center">
          <div className="dz-filename not-italic">
            <p className="text-base font-medium my-3">{file.name}</p>
          </div>
          <div className="text-xs not-italic">{formatFileSize(file.size)}</div>
        </div>
      </div>
      <button onClick={removeFile(file)} className="text-xl size-7 absolute top-5 right-5 rounded-full flex items-center justify-center bg-neutral-40 dark:bg-neutral-100" data-dz-remove>
        <i className="las la-times"></i>
      </button>
    </div>
  ))
  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Upload Single File</h4>
      {myFiles.length > 0 ? (
        files
      ) : (
        <div {...getRootProps()} id="single-file">
          <div className="flex flex-col items-center text-center clickable-single cursor-pointer n20-box lg:p-10 xl:p-[60px]">
            <input {...onUpload} {...getInputProps()} />
            <img src="/images/single-file.png" className="mb-6 lg:mb-10" alt="" />
            <h5 className="font-semibold mb-4">Drop or Select file</h5>
            <p>
              Drop files here or click <span className="text-primary-300">Browse</span> through your machine
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SingleFile
