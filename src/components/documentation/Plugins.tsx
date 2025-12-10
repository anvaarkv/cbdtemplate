const Plugins = () => {
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Plugins</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">You can find all the third party plugins used in this project at package.json file.</h4>

        <p className="mb-5">For add new plugins, run this command:</p>
        <div className="bg-neutral-900 p-5 rounded-md mb-5">
          <code className="text-base text-neutral-20">npm install {`<plugin-name>`}</code>
        </div>

        <p className="mb-5">For remove plugins, run this command:</p>
        <div className="bg-neutral-900 p-5 rounded-md mb-5">
          <code className="text-base text-neutral-20">npm uninstall {`<plugin-name>`}</code>
        </div>
      </div>

      <h4>Here is the list of plugins with description and documentation link:</h4>
      {/* <!-- Plugins list with description and documentation link --> */}

      {/* <!-- Apexcharts --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Apexcharts
        </h5>
        <p>Apexcharts is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://apexcharts.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Dropzone --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Dropzone
        </h5>
        <p>Dropzone is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://dropzonejs.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Datepicker --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Datepicker
        </h5>
        <p>React Datepicker is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://reactdatepicker.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Fullcalendar --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Fullcalendar
        </h5>
        <p>Fullcalendar is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://fullcalendar.io/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Glightbox --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Modal Video
        </h5>
        <p>React Modal Video is a used to display videos in a modal popup.</p>
        <a href="https://appleple.github.io/react-modal-video/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Highlight.js --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Syntax Highlighter
        </h5>
        <p>React Syntax Highlighter is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://github.com/react-syntax-highlighter/react-syntax-highlighter" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- mapbox gl --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> mapbox gl
        </h5>
        <p>mapbox gl is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://docs.mapbox.com/mapbox-gl-js/api/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Select --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Select
        </h5>
        <p>React Select is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://react-select.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Hook Form --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Hook Form
        </h5>
        <p>React Hook Form is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://react-hook-form.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Quill --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Quill
        </h5>
        <p>React Quill is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://github.com/zenoamaro/react-quill" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- MUI Data Grid --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> MUI Data Grid
        </h5>
        <p>MUI Data Grid is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://mui.com/x/react-data-grid/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Notistack --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Notistack
        </h5>
        <p>Notistack is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://notistack.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Sortable js --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i>React Sortable js
        </h5>
        <p>Sortable js is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://github.com/SortableJS/react-sortablejs" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- sweetalert2 --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Sweetalert2
        </h5>
        <p>Sweetalert2 is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://sweetalert2.github.io/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Swiper js --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Swiper js
        </h5>
        <p>Swiper js is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://swiperjs.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- React Joyride --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> React Joyride
        </h5>
        <p>React Joyride is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://react-joyride.com/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>

      {/* <!-- Wowjs --> */}
      <div className="white-box">
        <h5 className="mb-4 bb-dashed-n30 flex items-center gap-2">
          <i className="las la-plug text-3xl text-primary-300"></i> Wowjs
        </h5>
        <p>Wowjs is a powerful and flexible JavaScript framework for building modern web applications. It provides a simple and elegant way to add interactivity to your HTML.</p>
        <a href="https://wowjs.uk/" target="_blank" className="text-primary-300 flex text-base mt-5 font-medium">
          Documentation Link
        </a>
      </div>
    </div>
  )
}

export default Plugins
