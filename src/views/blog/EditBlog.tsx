import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import PhotoUpload from '@/components/upload/PhotoUpload'
import { useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const blogContent = `  
    <h1>The Future of Web Directories</h1>
    <p><br /></p>
    <h2>Introduction</h2>
    <p><br /></p>
    <h3>Understanding Web Directories</h3>
    <p><br /></p>
    <p>Web directories have been a crucial part of the internet's history, helping users find websites based on categories. With the rise of search engines, their role has diminished, but they still hold value for specific niches and SEO strategies.</p>
     <p>
        <br />
      </p>

      <h4>Why Web Directories Still Matter</h4>
      <p>
        <br />
      </p>

      <h5>SEO Benefits</h5>
      <p>
        <br />
      </p>

      <p>Web directories can provide backlinks to websites, which are beneficial for search engine optimization. A reputable directory can boost a website’s ranking by providing high-quality, authoritative links.</p>
      <p>
        <br />
      </p>

      <h6>Niche Focus</h6>
      <p>
        <br />
      </p>

      <p>Some directories focus on specific industries or niches, making them valuable tools for targeted traffic. A listing in the right directory can bring in highly relevant visitors.</p>
      <p>
        <br />
      </p>

      <h3>The Evolution of Web Directories</h3>
      <p>
        <br />
      </p>

      <p>What makes modern web directories different? Instead of just being a list of links, many are now focusing on providing value-added services, including reviews, ratings, and other user-generated content that helps enhance the experience for both users and businesses.</p>
      <p>
        <br />
      </p>

      <h3>Why Choose Our Directory?</h3>
      <p>
        <br />
      </p>

      <p>We offer a simple, effective way to promote your site in our directory. Starting with a low bid, you can gradually move your way up to the top and ensure maximum visibility on our platform. But what sets us apart is the additional benefits you receive when you rank in our top spots.</p>
      <p>
        <br />
      </p>

      <p>Not only will your link appear higher in the directory list, but it will also be featured prominently on our home page, making it one of the first things that visitors see when they come to our site.</p>
      <p>
        <br />
      </p>

      <p>
        <strong>Why Web Directories Still Work</strong>
      </p>
      <p>
        <br />
      </p>

      <p>
        <em>The SEO potential in a high-quality, relevant directory is still significant today.</em>
      </p>
      <p>
        <br />
      </p>

      <p>
        <u>Your spot in a directory is just the first step in long-term SEO strategy.</u>
      </p>
      <p>
        <br />
      </p>

      <h3>Features of Our Directory</h3>
      <p>
        <br />
      </p>

      <ul>
        <li>
          Provides{' '}
          <a href="#" rel="noopener noreferrer" target="_blank">
            external link opportunities
          </a>{' '}
          to boost SEO
        </li>
        <li>
          Enables{' '}
          <a href="/dashboard/blog" rel="noopener noreferrer" target="_blank">
            internal link generation
          </a>{' '}
          for easier navigation
        </li>
        <li>Offers customizable content submission for businesses</li>
        <li>Renders a modern and mobile-friendly user interface</li>
        <li>Supports a diverse range of categories for any niche market</li>
      </ul>
      <p>
        <br />
      </p>

      <h3>How to Get Started</h3>
      <p>
        <br />
      </p>

      <ol>
        <li>Sign Up: Create an account and verify your email</li>
        <li>Submit: Add your website’s details, including description and URL</li>
        <li>Optimize: Keep your listing up-to-date for the best results</li>
      </ol>
      <p>
        <br />
      </p>

      <h3>Customer Testimonial</h3>
      <p>
        <br />
      </p>

      <blockquote>"Using this directory service has greatly improved my website's traffic and SEO performance!"</blockquote>
      <p>
        <br />
      </p>

      <h3>Code Example</h3>
      <p>
        <br />
      </p>

      <pre className="ql-syntax" spellCheck="false">
        <span className="hljs-keyword">import</span> <span className="hljs-title class_">React</span> <span className="hljs-keyword">from</span> <span className="hljs-string">'react'</span>;<span className="hljs-keyword">import</span> <span className="hljs-title class_">ReactDOM</span> <span className="hljs-keyword">from</span> <span className="hljs-string">'react-dom'</span>;
        <span className="hljs-keyword">import</span> <span className="hljs-title class_">ReactMarkdown</span> <span className="hljs-keyword">from</span> <span className="hljs-string">'react-markdown'</span>;<span className="hljs-keyword">import</span> rehypeHighlight <span className="hljs-keyword">from</span> <span className="hljs-string">'rehype-highlight'</span>;
        <span className="hljs-title class_">ReactDOM</span>.<span className="hljs-title function_">render</span>(
        <span className="hljs-tag">
          &lt;<span className="hljs-name">ReactMarkdown</span> <span className="hljs-attr">rehypePlugins</span>=<span className="hljs-string">{[rehypeHighlight]}</span>&gt;
        </span>
        {'# Add markdown here'}
        <span className="hljs-tag">
          &lt;/<span className="hljs-name">ReactMarkdown</span>&gt;
        </span>
        ,<span className="hljs-variable language_">document</span>.<span className="hljs-title function_">querySelector</span>(<span className="hljs-string">'#content'</span>) );
      </pre>
      <p>
        <br />
      </p>

      <p>Lorem Ipsum has long been the industry standard for placeholder text. It's a tried and tested way to see what your website layout would look like without having actual content in place.</p>
      <p>
        <br />
      </p>

      <p>
        <strong>Why Do We Use Lorem Ipsum?</strong>
      </p>
      <p>
        <br />
      </p>

      <p>Lorem Ipsum is used because it provides a natural distribution of characters and words, which is helpful when testing layouts. It avoids the repetition that you’d see if using “Content here, content here” placeholders.</p>
      <p>
        <br />
      </p>

      <p>
        <img src="./assets/images/blog/blog-1.png" alt="Example Image 1" />
      </p>
      <p>
        <br />
      </p>

      <p>Investing in link building through directories remains one of the best long-term strategies for SEO. And at just $1 per link, it's an affordable way to start your SEO journey.</p>
      <p>
        <br />
      </p>

      <p>
        <img src="./assets/images/blog/blog-2.png" alt="Example Image 2" />
      </p>
      <p>
        <br />
      </p>
`

const EditBlog = () => {
  const [value, setValue] = useState(blogContent)

  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Edit Blog" items={['Blog', 'Edit']} />

      {/* create blog */}
      <div className="white-box">
        <h4 className="bb-dashed-n30">Edit Blog</h4>
        <div className="flex flex-col gap-4 xxl:gap-6">
          <div>
            <h5 className="mb-2">Details</h5>
            <p className="s-text mb-5 xl:mb-8">Title, short description, image...</p>
            <div className="form-input mb-4 xl:mb-6">
              <input type="text" id="post_name" placeholder="Name" defaultValue="Post Title" />
              <label htmlFor="post_name">Post Title</label>
            </div>
            <div className="form-input mb-4 xl:mb-6">
              <textarea id="sub-desc" rows={4} placeholder="Say something" defaultValue="Sub Description"></textarea>
              <label htmlFor="sub-desc" className="textarea">
                Sub Description
              </label>
            </div>
            <p className="l-text font-medium mb-4">Content</p>
            <section className="mb-4 xl:mb-6 min-h-[180px]">
              <ReactQuill theme="snow" value={value} onChange={(content) => setValue(content)} />
            </section>
            <p className="l-text font-medium mb-4">Cover Image</p>
            <PhotoUpload />
          </div>

          <div>
            <h5 className="mb-2">Properties</h5>
            <p className="s-text mb-5 xl:mb-8">Additional functions and attributes...</p>
            <div className="grid grid-cols-2 gap-4 xxl:gap-6 mb-6">
              {/* <!-- Tags --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti={true}
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Fashion', value: 'fashion' },
                    { label: 'Beauty', value: 'beauty' },
                    { label: 'Lifestyle', value: 'lifestyle' },
                    { label: 'Travel', value: 'travel' },
                    { label: 'Food', value: 'food' },
                    { label: 'Health', value: 'health' },
                    { label: 'Fitness', value: 'fitness' },
                    { label: 'Technology', value: 'technology' },
                    { label: 'Design', value: 'design' },
                    { label: 'Marketing', value: 'marketing' }
                  ]}
                  defaultValue={[
                    { label: 'Fashion', value: 'fashion' },
                    { label: 'Beauty', value: 'beauty' },
                    { label: 'Lifestyle', value: 'lifestyle' }
                  ]}
                />
              </div>
              {/* <!-- Meta title --> */}
              <div className="form-input col-span-2">
                <input type="text" id="meta_title" defaultValue="Meta Title" placeholder="Meta Title" />
                <label htmlFor="meta_title">Meta Title</label>
              </div>

              {/* <!-- Meta desc --> */}
              <div className="form-input col-span-2">
                <textarea id="meta-desc" rows={4} defaultValue="Meta Description" placeholder="Meta Description"></textarea>
                <label htmlFor="meta-desc" className="textarea">
                  Meta Description
                </label>
              </div>
              {/* <!-- meta keywords --> */}
              <div className="col-span-2">
                <CustomSelect
                  isMulti={true}
                  controlClassName="xl:!py-2 !border-neutral-30 dark:!border-neutral-500"
                  options={[
                    { label: 'Technology', value: 'technology' },
                    { label: 'Design', value: 'design' },
                    { label: 'Marketing', value: 'marketing' },
                    { label: 'Trending', value: 'trending' },
                    { label: 'Fashion', value: 'fashion' },
                    { label: 'Beauty', value: 'beauty' },
                    { label: 'Lifestyle', value: 'lifestyle' },
                    { label: 'Travel', value: 'travel' },
                    { label: 'Food', value: 'food' },
                    { label: 'Health', value: 'health' },
                    { label: 'Fitness', value: 'fitness' }
                  ]}
                  defaultValue={[
                    { label: 'Technology', value: 'technology' },
                    { label: 'Design', value: 'design' },
                    { label: 'Marketing', value: 'marketing' }
                  ]}
                />
              </div>
              <div className="col-span-2">
                <label htmlFor="enable-comment" className="switch flex">
                  <input id="enable-comment" defaultChecked type="checkbox" />
                  <span className="inner primary"></span>
                  Enable Comments
                </label>
              </div>
              <div className="col-span-2">
                <label htmlFor="publish" className="switch flex">
                  <input id="publish" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                  Publish
                </label>
              </div>
            </div>
          </div>

          <div className="col-span-2 flex gap-4">
            <button className="btn-primary">Create Post</button>
            <button className="btn-primary-outlined">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditBlog
