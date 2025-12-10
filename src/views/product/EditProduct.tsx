import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PhotoUpload from '@/components/upload/PhotoUpload'
import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const EditProduct = () => {
  const [editorContent, setEditorContent] = useState('Product Description')
  const [isTaxIncluded, setIsTaxIncluded] = useState(true)
  const modules = {
    toolbar: [[{ header: [1, 2, false] }], ['bold', 'italic', 'underline', 'strike', 'blockquote'], [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }], ['link', 'image'], ['clean']]
  }

  const formats = ['header', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'list', 'bullet', 'indent', 'link', 'image']

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Edit Product" items={['Pages', 'Edit Product']} />

      <div className="white-box">
        <h4 className="bb-dashed-n30">Edit product</h4>
        <div className="flex flex-col gap-4 xxl:gap-6">
          <div>
            <h5 className="mb-2">Details</h5>
            <p className="s-text mb-5 xl:mb-8">Title, short description, image...</p>
            <div className="form-input mb-4 xl:mb-6">
              <input type="text" id="product_name" defaultValue="Product Name" placeholder="Name" />
              <label htmlFor="product_name">Product Name</label>
            </div>
            <div className="form-input mb-4 xl:mb-6">
              <textarea id="sub-desc" rows={4} defaultValue="Sub Description"></textarea>
              <label htmlFor="sub-desc" className="textarea">
                Sub Description
              </label>
            </div>
            <p className="l-text font-medium mb-4">Content</p>
            <ReactQuill theme="snow" value={editorContent} onChange={setEditorContent} modules={modules} formats={formats} className="mb-4 xl:mb-6" />
            <p className="l-text font-medium mb-4">Images</p>
            <PhotoUpload />
          </div>

          <div>
            <h5 className="mb-2">Properties</h5>
            <p className="s-text mb-5 xl:mb-8">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              <div className="form-input col-span-2 md:col-span-1">
                <input type="text" id="product_code" defaultValue="ED-123456" placeholder="Product code" />
                <label htmlFor="product_code">Product Code</label>
              </div>
              <div className="form-input col-span-2 md:col-span-1">
                <input type="text" id="product_sku" defaultValue="ED-123456" placeholder="Product sku" />
                <label htmlFor="product_sku">Product SKU</label>
              </div>
              <div className="form-input col-span-2 md:col-span-1">
                <input type="text" id="quantity" defaultValue="10" placeholder="Product sku" />
                <label htmlFor="quantity">Quantity</label>
              </div>

              <div className="relative col-span-2 md:col-span-1">
                <CustomSelect
                  controlClassName="xl:!py-2.5"
                  options={[
                    { label: 'Shirt', value: 'shirt' },
                    { label: 'T-shirt', value: 't-shirt' },
                    { label: 'Pants', value: 'pants' },
                    { label: 'Shoes', value: 'shoes' },
                    { label: 'Hat', value: 'hat' },
                    { label: 'Bag', value: 'bag' },
                    { label: 'Other', value: 'other' }
                  ]}
                  defaultValue={{ label: 'Shirt', value: 'shirt' }}
                  placeholder="Category"
                />
              </div>
              <div className="relative col-span-2 md:col-span-1">
                <CustomSelect
                  controlClassName="xl:!py-2.5"
                  placeholder="Colors"
                  isMulti={true}
                  options={[
                    { label: 'Blue', value: 'blue' },
                    { label: 'Red', value: 'red' },
                    { label: 'Green', value: 'green' },
                    { label: 'Yellow', value: 'yellow' },
                    { label: 'Black', value: 'black' },
                    { label: 'White', value: 'white' },
                    { label: 'Gray', value: 'gray' },
                    { label: 'Pink', value: 'pink' },
                    { label: 'Purple', value: 'purple' }
                  ]}
                  defaultValue={[
                    { label: 'Blue', value: 'blue' },
                    { label: 'Red', value: 'red' }
                  ]}
                />
              </div>
              <div className="relative col-span-2 md:col-span-1">
                <CustomSelect
                  controlClassName="xl:!py-2.5"
                  placeholder="Sizes"
                  isMulti
                  options={[
                    { label: 'xs', value: 'xs' },
                    { label: 's', value: 's' },
                    { label: 'm', value: 'm' },
                    { label: 'l', value: 'l' },
                    { label: 'xl', value: 'xl' },
                    { label: 'xxl', value: 'xxl' },
                    { label: 'xxxl', value: 'xxxl' }
                  ]}
                  defaultValue={[
                    { label: 'xs', value: 'xs' },
                    { label: 's', value: 's' }
                  ]}
                />
              </div>
              <div className="col-span-2">
                <CustomSelect
                  controlClassName="xl:!py-2.5"
                  placeholder="Tags"
                  isMulti
                  options={[
                    { label: 'New', value: 'new' },
                    { label: 'Sale', value: 'sale' },
                    { label: 'Featured', value: 'featured' },
                    { label: 'Popular', value: 'popular' },
                    { label: 'Best Seller', value: 'best-seller' },
                    { label: 'Top Rated', value: 'top-rated' },
                    { label: 'On Sale', value: 'on-sale' },
                    { label: 'In Stock', value: 'in-stock' },
                    { label: 'Out of Stock', value: 'out-of-stock' },
                    { label: 'Pre-Order', value: 'pre-order' },
                    { label: 'Back Order', value: 'back-order' },
                    { label: 'Custom', value: 'custom' }
                  ]}
                  defaultValue={[
                    { label: 'New', value: 'new' },
                    { label: 'Sale', value: 'sale' }
                  ]}
                />
              </div>
            </div>
            <p className="l-text mb-4">Gender</p>

            <div className="col-span-2 flex gap-4 mb-6">
              <div className="custom-radio">
                <input type="radio" id="men" value="men" name="address" defaultChecked />
                <label htmlFor="men" className="primary">
                  Men
                </label>
              </div>
              <div className="custom-radio">
                <input type="radio" id="women" value="women" name="address" />
                <label htmlFor="women" className="primary">
                  Women
                </label>
              </div>
            </div>
            <div className="flex mb-6 items-center gap-4">
              <label htmlFor="switch7" className="switch flex justify-center">
                <input id="switch7" type="checkbox" defaultChecked />
                <span className="inner primary"></span>
              </label>
              <div className="form-input">
                <input type="text" id="sale_label" defaultValue="Sale" placeholder="Sale Label" />
                <label htmlFor="sale_label">Sale Label</label>
              </div>
            </div>
            <div className="flex mb-6 items-center gap-4">
              <label htmlFor="switch8" className="switch flex justify-center">
                <input id="switch8" type="checkbox" />
                <span className="inner primary"></span>
              </label>
              <div className="form-input">
                <input type="text" id="new_label" defaultValue="New" placeholder="Sale Label" />
                <label htmlFor="new_label">Enter new label</label>
              </div>
            </div>
          </div>

          <div>
            <h5 className="mb-2">Pricing</h5>
            <p className="s-text mb-5 xl:mb-8">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              <div className="relative flex items-center gap-2 sm:gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6 col-span-1">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Regular Price
                </label>
                <i className="las la-dollar-sign text-2xl"></i>
                <input type="number" placeholder="0.00" defaultValue="100" className="w-full bg-transparent py-3 lg:py-4" />
              </div>
              <div className="relative flex items-center gap-2 sm:gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6 col-span-1">
                <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                  Sale Price
                </label>
                <i className="las la-dollar-sign text-2xl"></i>
                <input type="number" placeholder="0.00" defaultValue="80" className="w-full bg-transparent py-3 lg:py-4" />
              </div>
              <div className="col-span-2">
                <label htmlFor="switch144" className="switch flex">
                  <input id="switch144" type="checkbox" checked={isTaxIncluded} onChange={() => setIsTaxIncluded(!isTaxIncluded)} />
                  <span className="inner primary"></span>
                  Price Includes taxes
                </label>
              </div>
              {!isTaxIncluded && (
                <div className="relative flex items-center gap-4 rounded-xl border border-neutral-30 px-4 dark:border-neutral-500 lg:px-6 col-span-2">
                  <label htmlFor="input" className="absolute -top-2 bg-neutral-0 px-2 text-xs dark:bg-neutral-904">
                    Tax (%)
                  </label>
                  <i className="las la-percent text-2xl"></i>
                  <input type="number" placeholder="0.00" defaultValue="10" className="w-full bg-transparent py-3 lg:py-4" />
                </div>
              )}
              <div className="col-span-2">
                <label htmlFor="switch9" className="switch flex">
                  <input id="switch9" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                  Publish
                </label>
              </div>
              <div className="col-span-2 mt-4 flex gap-4">
                <button className="btn-primary">Create Product</button>
                <button className="btn-primary-outlined">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditProduct
