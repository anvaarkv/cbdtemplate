import ChangeLog from '@/components/documentation/ChangeLog'
import Color from '@/components/documentation/Color'
import Configuration from '@/components/documentation/Configuration'
import DarkMode from '@/components/documentation/DarkMode'
import GettingStarted from '@/components/documentation/GettingStarted'
import Layout from '@/components/documentation/Layout'
import Plugins from '@/components/documentation/Plugins'
import Styling from '@/components/documentation/Styling'
import Dashboard from '@/layouts/Dashboard'
import BlogDetails from '@/views/blog/BlogDetails'
import BlogList from '@/views/blog/BlogList'
import CreateBlog from '@/views/blog/CreateBlog'
import EditBlog from '@/views/blog/EditBlog'
import Analytics from '@/views/dashboards/Analytics'
import AppPage from '@/views/dashboards/App'
import Banking from '@/views/dashboards/Banking'
import Booking from '@/views/dashboards/Booking'
import Calendar from '@/views/dashboards/Calender'
import Chat from '@/views/dashboards/Chat'
import Ecommerce from '@/views/dashboards/ECommerce'
import File from '@/views/dashboards/File'
import FileManager from '@/views/dashboards/FileManager'
import Kanban from '@/views/dashboards/Kanban'
import Mail from '@/views/dashboards/Mail'
import Permissions from '@/views/dashboards/Permissions'
import Roles from '@/views/dashboards/Roles'
import CreateInvoice from '@/views/invoice/CreateInvoice'
import EditInvoice from '@/views/invoice/EditInvoice'
import InvoiceDetails from '@/views/invoice/InvoiceDetails'
import InvoiceList from '@/views/invoice/InvoiceList'
import CreateJob from '@/views/job/CreateJob'
import EditJob from '@/views/job/EditJob'
import JobDetails from '@/views/job/JobDetails'
import JobList from '@/views/job/JobList'
import OrderDetails from '@/views/order/OrderDetails'
import OrderList from '@/views/order/OrderList'
import FourZeroThree from '@/views/pages/403'
import FourZeroFour from '@/views/pages/404'
import FiveZeroZero from '@/views/pages/500'
import AboutPage from '@/views/pages/About'
import Accordion from '@/views/pages/Accordion'
import Alert from '@/views/pages/Alert'
import Autocomplete from '@/views/pages/Autocomplete'
import Avatar from '@/views/pages/Avatar'
import Badge from '@/views/pages/Badge'
import BreadCrumbs from '@/views/pages/BreadCrumbs'
import Buttons from '@/views/pages/Buttons'
import Carousel from '@/views/pages/Carousel'
import Charts from '@/views/pages/Chart'
import Checkbox from '@/views/pages/Checkbox'
import Checkout from '@/views/pages/Checkout'
import CheckoutSuccess from '@/views/pages/CheckoutSuccess'
import Chip from '@/views/pages/Chip'
import Colors from '@/views/pages/Colors'
import ComingSoon from '@/views/pages/ComingSoon'
import ContactUS from '@/views/pages/ContactUs'
import CopyToClipboard from '@/views/pages/CopyToClipboard'
import Crypto from '@/views/pages/Crypto'
import DataTable from '@/views/pages/DataGrid'
import DialogPage from '@/views/pages/Dialog'
import Editor from '@/views/pages/Editor'
import Faqs from '@/views/pages/Faqs'
import ForgotPassword from '@/views/pages/ForgotPassword'
import ForgotPasswordModern from '@/views/pages/ForgotPasswordModern'
import FormValidation from '@/views/pages/FormValidation'
import Grid from '@/views/pages/Grid'
import Icons from '@/views/pages/Icons'
import Image from '@/views/pages/Image'
import Label from '@/views/pages/Label'
import LightBoxPage from '@/views/pages/Lightbox'
import List from '@/views/pages/List'
import Login from '@/views/pages/Login'
import LoginModern from '@/views/pages/LoginModern'
import Maintenance from '@/views/pages/Maintenance'
import Map from '@/views/pages/Map'
import MegaMenu from '@/views/pages/MegaMenu'
import Menu from '@/views/pages/Menu'
import Music from '@/views/pages/Music'
import NavigationBar from '@/views/pages/NavigationBar'
import NewPassword from '@/views/pages/NewPassword'
import NewPasswordModern from '@/views/pages/NewPasswordModern'
import NFT from '@/views/pages/NFT'
import OrganizationChart from '@/views/pages/OrganizationChart'
import Pagination from '@/views/pages/Pagination'
import Payment from '@/views/pages/Payment'
import Picker from '@/views/pages/Picker'
import Popover from '@/views/pages/Popover'
import Posts from '@/views/pages/Posts'
import Pricing from '@/views/pages/Pricing'
import Progress from '@/views/pages/Progress'
import RadioButton from '@/views/pages/RadioButton'
import StarRating from '@/views/pages/Rating'
import Register from '@/views/pages/Register'
import RegisterModern from '@/views/pages/RegisterModern'
import Scroll from '@/views/pages/Scroll'
import ScrollProgress from '@/views/pages/ScrollProgress'
import Shadows from '@/views/pages/Shadows'
import Shop from '@/views/pages/Shop'
import SliderPage from '@/views/pages/Slider'
import SnackBar from '@/views/pages/Snackbar'
import Stepper from '@/views/pages/Stepper'
import Switch from '@/views/pages/Switch'
import TablePage from '@/views/pages/Table'
import TabsPage from '@/views/pages/Tabs'
import TextField from '@/views/pages/Textfield'
import TextMaxLine from '@/views/pages/TextMaxLine'
import TimeLine from '@/views/pages/Timeline'
import ToolTipPage from '@/views/pages/Tooltip'
import TransferListPage from '@/views/pages/Transfer-list'
import Typography from '@/views/pages/Typography'
import Upload from '@/views/pages/Upload'
import Verify from '@/views/pages/Verify'
import VerifyModern from '@/views/pages/VerifyModern'
import WalkTour from '@/views/pages/Walktour'
import CreateProduct from '@/views/product/CreateProduct'
import EditProduct from '@/views/product/EditProduct'
import ManageReview from '@/views/product/ManageReview'
import ProductDetails from '@/views/product/ProductDetails'
import ProductList from '@/views/product/ProductList'
import Referrals from '@/views/product/Referrals'
import CreateTour from '@/views/tour/CreateTour'
import EditTour from '@/views/tour/EditTour'
import TourDetails from '@/views/tour/TourDetails'
import TourList from '@/views/tour/TourList'
import CreateUser from '@/views/user/CreateUser'
import EditUser from '@/views/user/EditUser'
import UserAccount from '@/views/user/UserAccount'
import UserCard from '@/views/user/UserCards'
import UserList from '@/views/user/UserList'
import UserProfile from '@/views/user/UserProfile'
import { createBrowserRouter } from 'react-router-dom'
export const router = createBrowserRouter([
  {
    element: <Dashboard />,
    children: [
      {
        path: '/',
        element: <Crypto />
      },
      {
        path: '/nft',
        element: <NFT />
      },
      {
        path: '/music',
        element: <Music />
      },
      {
        path: '/app',
        element: <AppPage />
      },
      {
        path: '/e-commerce',
        element: <Ecommerce />
      },
      {
        path: '/analytics',
        element: <Analytics />
      },
      {
        path: '/banking',
        element: <Banking />
      },
      {
        path: '/booking',
        element: <Booking />
      },
      {
        path: '/file',
        element: <File />
      },
      {
        path: '/user-profile',
        element: <UserProfile />
      },
      {
        path: '/user-cards',
        element: <UserCard />
      },
      {
        path: '/user-list',
        element: <UserList />
      },
      {
        path: '/create-user',
        element: <CreateUser />
      },
      {
        path: '/edit-user',
        element: <EditUser />
      },
      {
        path: '/user-account',
        element: <UserAccount />
      },
      {
        path: '/product-list',
        element: <ProductList />
      },
      {
        path: '/product-details',
        element: <ProductDetails />
      },
      {
        path: '/create-product',
        element: <CreateProduct />
      },
      {
        path: '/edit-product',
        element: <EditProduct />
      },
      {
        path: '/manage-review',
        element: <ManageReview />
      },
      {
        path: '/referrals',
        element: <Referrals />
      },
      {
        path: '/order-list',
        element: <OrderList />
      },
      {
        path: '/order-details',
        element: <OrderDetails />
      },
      {
        path: '/invoice-list',
        element: <InvoiceList />
      },
      {
        path: '/invoice-details',
        element: <InvoiceDetails />
      },
      {
        path: '/create-invoice',
        element: <CreateInvoice />
      },
      {
        path: '/edit-invoice',
        element: <EditInvoice />
      },
      {
        path: '/blog-list',
        element: <BlogList />
      },
      {
        path: '/blog-details',
        element: <BlogDetails />
      },
      {
        path: '/create-blog',
        element: <CreateBlog />
      },
      {
        path: '/edit-blog',
        element: <EditBlog />
      },
      {
        path: '/tour-list',
        element: <TourList />
      },
      {
        path: '/tour-details',
        element: <TourDetails />
      },
      {
        path: '/create-tour',
        element: <CreateTour />
      },
      {
        path: '/edit-tour',
        element: <EditTour />
      },
      {
        path: '/job-list',
        element: <JobList />
      },
      {
        path: '/job-details',
        element: <JobDetails />
      },
      {
        path: '/create-job',
        element: <CreateJob />
      },
      {
        path: '/edit-job',
        element: <EditJob />
      },
      {
        path: '/file-manager',
        element: <FileManager />
      },
      {
        path: '/mail',
        element: <Mail />
      },
      {
        path: '/chat',
        element: <Chat />
      },
      {
        path: '/calendar',
        element: <Calendar />
      },
      {
        path: '/kanban',
        element: <Kanban />
      },
      {
        path: '/roles',
        element: <Roles />
      },
      {
        path: '/permissions',
        element: <Permissions />
      },
      {
        path: '/colors',
        element: <Colors />
      },
      {
        path: '/typography',
        element: <Typography />
      },
      {
        path: '/shadows',
        element: <Shadows />
      },
      {
        path: '/grid',
        element: <Grid />
      },
      {
        path: '/icons',
        element: <Icons />
      },
      {
        path: '/accordion',
        element: <Accordion />
      },
      {
        path: '/alert',
        element: <Alert />
      },
      {
        path: '/autocomplete',
        element: <Autocomplete />
      },
      {
        path: '/avatar',
        element: <Avatar />
      },
      {
        path: '/badge',
        element: <Badge />
      },
      {
        path: '/breadcrumbs',
        element: <BreadCrumbs />
      },
      {
        path: '/buttons',
        element: <Buttons />
      },
      {
        path: '/checkbox',
        element: <Checkbox />
      },
      {
        path: '/chip',
        element: <Chip />
      },
      {
        path: '/data-grid',
        element: <DataTable />
      },
      {
        path: '/dialog',
        element: <DialogPage />
      },
      {
        path: '/list',
        element: <List />
      },
      {
        path: '/menu',
        element: <Menu />
      },
      {
        path: '/pagination',
        element: <Pagination />
      },
      {
        path: '/pickers',
        element: <Picker />
      },
      {
        path: '/popover',
        element: <Popover />
      },
      {
        path: '/progress',
        element: <Progress />
      },
      {
        path: '/radio-button',
        element: <RadioButton />
      },
      {
        path: '/rating',
        element: <StarRating />
      },
      {
        path: '/slider',
        element: <SliderPage />
      },
      {
        path: '/stepper',
        element: <Stepper />
      },
      {
        path: '/switch',
        element: <Switch />
      },
      {
        path: '/table',
        element: <TablePage />
      },
      {
        path: '/tabs',
        element: <TabsPage />
      },
      {
        path: '/input',
        element: <TextField />
      },
      {
        path: '/timeline',
        element: <TimeLine />
      },
      {
        path: '/tooltip',
        element: <ToolTipPage />
      },
      {
        path: '/transfer-list',
        element: <TransferListPage />
      },
      {
        path: '/charts',
        element: <Charts />
      },
      {
        path: '/maps',
        element: <Map />
      },
      {
        path: '/editor',
        element: <Editor />
      },
      {
        path: '/copy-to-clipboard',
        element: <CopyToClipboard />
      },
      {
        path: '/upload',
        element: <Upload />
      },
      {
        path: '/carousel',
        element: <Carousel />
      },
      {
        path: '/mega-menu',
        element: <MegaMenu />
      },
      {
        path: '/form-validation',
        element: <FormValidation />
      },
      {
        path: '/lightbox',
        element: <LightBoxPage />
      },
      {
        path: '/image',
        element: <Image />
      },
      {
        path: '/label',
        element: <Label />
      },
      {
        path: '/scroll',
        element: <Scroll />
      },
      {
        path: '/scroll-progress',
        element: <ScrollProgress />
      },
      {
        path: '/snackbar',
        element: <SnackBar />
      },
      {
        path: '/text-max-line',
        element: <TextMaxLine />
      },
      {
        path: '/navigation-bar',
        element: <NavigationBar />
      },
      {
        path: '/organization-chart',
        element: <OrganizationChart />
      },
      {
        path: '/walktour',
        element: <WalkTour />
      },
      {
        path: '/about-us',
        element: <AboutPage />
      },
      {
        path: '/contact-us',
        element: <ContactUS />
      },
      {
        path: '/faqs',
        element: <Faqs />
      },
      {
        path: '/pricing-plan',
        element: <Pricing />
      },
      {
        path: '/payment',
        element: <Payment />
      },

      {
        path: '/shop',
        element: <Shop />
      },
      {
        path: '/checkout',
        element: <Checkout />
      },
      {
        path: '/blogs',
        element: <Posts />
      },
      {
        path: '/checkout-success',
        element: <CheckoutSuccess />
      },
      {
        path: '/getting-started',
        element: <GettingStarted />
      },
      {
        path: '/configuration',
        element: <Configuration />
      },
      {
        path: '/dark-mode',
        element: <DarkMode />
      },
      {
        path: '/color',
        element: <Color />
      },
      {
        path: '/styling',
        element: <Styling />
      },
      {
        path: '/plugins',
        element: <Plugins />
      },
      {
        path: '/layout',
        element: <Layout />
      },
      {
        path: '/changelog',
        element: <ChangeLog />
      }
    ]
  },
  {
    path: '/coming-soon',
    element: <ComingSoon />
  },
  {
    path: '/maintenance',
    element: <Maintenance />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/sign-up',
    element: <Register />
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />
  },
  {
    path: '/new-password',
    element: <NewPassword />
  },
  {
    path: '/verify-email',
    element: <Verify />
  },
  {
    path: '/login-modern',
    element: <LoginModern />
  },
  {
    path: '/sign-up-modern',
    element: <RegisterModern />
  },
  {
    path: '/forgot-password-modern',
    element: <ForgotPasswordModern />
  },
  {
    path: '/verify-email-modern',
    element: <VerifyModern />
  },
  {
    path: '/new-password-modern',
    element: <NewPasswordModern />
  },
  {
    path: '/403',
    element: <FourZeroThree />
  },
  {
    path: '/404',
    element: <FourZeroFour />
  },
  {
    path: '/500',
    element: <FiveZeroZero />
  },
  {
    path: '*',
    element: <FourZeroFour />
  }
])
