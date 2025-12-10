const GettingStarted = () => {
  return (
    <div className="space-y-4 xl:space-y-6">
      <h2 className="mb-5">Getting Started</h2>
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Welcome to the Softify documentation!</h4>
        <p>
          Softify is a comprehensive and multipurpose dashboard designed to help you create, manage, and maintain any project dashboard with ease. Whether you're a developer, designer, or business owner, Softify offers a wide range of features and services to streamline your workflow and enhance productivity. With Softify, you can take advantage of its intuitive user interface, customizable
          components, and powerful tools to build dashboards that meet your specific needs. The platform supports various integrations, allowing you to connect with other tools and services seamlessly. Additionally, Softify provides detailed analytics and reporting features to help you monitor your project's progress and make data-driven decisions. Let's get started and explore the full potential
          of Softify to transform the way you manage your projects!
        </p>
      </div>
      {/* <!-- Installation --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Installation</h4>
        <p className="mb-6">
          To get started with Softify, Unzip the downloaded file and open command prompt or terminal in the project directory. This project dev tools required Node.js, npm, and Git. If you haven't installed these tools yet, you can download and install them from the official websites. As You have installed the tools and NodeJS and Git Accessible from command prompt or terminal, run the following
          command to install dependencies:
        </p>
        <div className="bg-neutral-900 p-5 rounded-md mb-5">
          <code className="text-base text-neutral-20">npm install</code>
        </div>
      </div>
      {/* <!-- Development Server --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Development Server</h4>
        <p className="mb-6">Start the development server with the following command:</p>
        <div className="bg-neutral-900 p-5 rounded-md mb-5">
          <code className="text-base text-neutral-20">npm run dev</code>
        </div>
        <p className="mb-6">This will start the development server and open your default web browser to the application. You can now start developing your project dashboard.</p>
        <p className="mb-6">To access the admin dashboard, open your web browser and navigate to the following URL:</p>

        <a href="http://localhost:5173" className="text-base text-neutral-20 text-primary-300 underline block mb-5">
          http://localhost:5173
        </a>

        <p>To close the development server, press Ctrl+C in the terminal or simply close the terminal window.</p>
      </div>
      {/* <!-- Production Build --> */}
      <div className="white-box">
        <h4 className="mb-4 bb-dashed-n30">Production Build</h4>
        <p className="mb-6">To create a production build of your application, run the following command:</p>
        <div className="bg-neutral-900 p-5 rounded-md mb-5">
          <code className="text-base text-neutral-20">npm run build</code>
        </div>
        <p className="mb-6">This will create an optimized and production-ready build of your application.</p>
      </div>
    </div>
  )
}

export default GettingStarted
