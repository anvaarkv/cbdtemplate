import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'

const AvatarUpload = () => {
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
    <div className="dz-preview dz-file-preview flex relative justify-center bg-neutral-20 dark:bg-neutral-903 items-center p-2 rounded-full">
      <div className="size-40 rounded-full flex items-center justify-center cursor-pointer  clickable-avatar  bg-neutral-20 dark:bg-neutral-903 border-4 border-neutral-0 dark:border-neutral-904">
        <img className="size-40 object-cover object-center rounded-full" src={URL.createObjectURL(file)} alt="" />
      </div>
    </div>
  ))
  return (
    <div className="white-box">
      <h4 className="bb-dashed-n30">Upload Avatar</h4>
      <div className="flex flex-col items-center text-center n20-box lg:p-10 xl:p-[60px]">
        {myFiles.length > 0 ? (
          files
        ) : (
          <form {...getRootProps()} action="#" id="avatar-upload">
            <div className="size-40 rounded-full flex items-center justify-center cursor-pointer clickable-avatar bg-neutral-20 dark:bg-neutral-903 border-4 border-neutral-0 dark:border-neutral-904">
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center avatar-img">
                <i className="las la-camera text-3xl text-neutral-100"></i>
                <p>Upload Photo</p>
              </div>
            </div>
          </form>
        )}
        <p className="text-center text-neutral-100 mt-6">
          Allowed *.jpeg, *.jpg, *.png, *.gif <br />
          max size of 3 Mb
        </p>
      </div>
    </div>
  )
}

export default AvatarUpload
