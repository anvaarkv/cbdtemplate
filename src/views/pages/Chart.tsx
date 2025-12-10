import AreaChart from '@/components/charts/AreaChart'
import BarChart from '@/components/charts/BarChart'
import ColumnChart from '@/components/charts/ColumnChart'
import ColumnMultipleChart from '@/components/charts/ColumnMultipleChart'
import ColumnNegativeChart from '@/components/charts/ColumnNegative'
import ColumnStackedChart from '@/components/charts/ColumnStacked'
import DonutChart from '@/components/charts/DonutChart'
import LineChart from '@/components/charts/LineChart'
import MixedChart from '@/components/charts/MixedChart'
import PieChart from '@/components/charts/PieChart'
import RadarChart from '@/components/charts/RadarChart'
import RadialBarChart from '@/components/charts/RadialBarChart'
import BreadCrumb from '@/components/shared/BreadCrumb'

const Charts = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Charts" items={['Pages', 'Charts']} />
      {/* charts */}
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Area</h4>
              <AreaChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Line</h4>
              <LineChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Column Single</h4>
              <ColumnChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Column Multiple</h4>
              <ColumnMultipleChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Column Stacked</h4>
              <ColumnStackedChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Column Negative</h4>
              <ColumnNegativeChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Bar Chart</h4>
              <BarChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Mixed</h4>
              <MixedChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Pie</h4>
              <PieChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Donut</h4>
              <DonutChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Radial Bar</h4>
              <RadialBarChart />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="n20-box !pb-2 overflow-hidden">
              <h4 className="bb-dashed-n40">Radar</h4>
              <RadarChart />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Charts
