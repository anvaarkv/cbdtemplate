import BestSalesMan from '@/components/dashboards/ecommerce/BestSalesMan'
import CurrentBalance from '@/components/dashboards/ecommerce/CurrentBalance'
import Hero from '@/components/dashboards/ecommerce/Hero'
import LatestProducts from '@/components/dashboards/ecommerce/LatestProducts'
import Products from '@/components/dashboards/ecommerce/Products'
import SaleByPerson from '@/components/dashboards/ecommerce/SaleByPerson'
import SaleInYears from '@/components/dashboards/ecommerce/SaleInYears'
import SalesOverview from '@/components/dashboards/ecommerce/SalesOverview'
import Statistics from '@/components/dashboards/ecommerce/Statistics'
import YearlySales from '@/components/dashboards/ecommerce/YearlySales'

const Ecommerce = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <Hero />
      <Products />
      <Statistics />
      <CurrentBalance />
      <YearlySales />
      <SaleByPerson />
      <SalesOverview />
      <SaleInYears />
      <BestSalesMan />
      <LatestProducts />
    </div>
  )
}

export default Ecommerce
