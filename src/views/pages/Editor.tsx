import BreadCrumb from '@/components/shared/BreadCrumb'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const Editor = () => {
  const modules = {
    toolbar: [[{ header: [1, 2, 3, 4, 5, 6, false] }], ['bold', 'italic', 'underline', 'strike', 'blockquote'], [{ size: [] }], [{ font: [] }], [{ align: ['right', 'center', 'justify'] }], [{ list: 'ordered' }, { list: 'bullet' }], ['link', 'image'], [{ color: ['red', '#785412'] }], [{ background: ['red', '#785412'] }]]
  }

  const formats = ['header', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'list', 'bullet', 'link', 'color', 'image', 'background', 'align', 'size', 'font']
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Editor" items={['Pages', 'Editor']} />

      <section className="white-box">
        <div className="flex flex-col gap-4 lg:gap-6">
          <div className="white-box">
            <h4 className="bb-dashed-n30">Editor Simple</h4>
            <ReactQuill />
          </div>
          <div className="white-box">
            <h4 className="bb-dashed-n30">Editor Full</h4>
            <ReactQuill modules={modules} formats={formats} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Editor
