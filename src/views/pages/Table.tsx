import BreadCrumb from '@/components/shared/BreadCrumb'
import BasicTable from '@/components/table/BasicTable'
import CollapsibleTable from '@/components/table/CollapsibleTable'
import StickyHeadTable from '@/components/table/FixedHeader'
import SortingTable from '@/components/table/SortingTable'

const TablePage = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Table" items={['Pages', 'Table']} />
      {/* table */}
      <section className="white-box">
        <div className="flex flex-col gap-6 lg:gap-10">
          <div className="n20-box">
            <div className="bb-dashed-n40">
              <h4>Basic Table</h4>
            </div>
            <BasicTable />
          </div>
          {/* <!-- Selecting  --> */}
          <div className="n20-box">
            <div className="bb-dashed-n40 flex flex-col sm:flex-row sm:justify-between items-center justify-center gap-4">
              <h4>Sorting & Selecting</h4>
            </div>
            <SortingTable />
          </div>
          <div className="n20-box">
            <div className="bb-dashed-n40 flex flex-col sm:flex-row sm:justify-between items-center justify-center gap-4">
              <h4>Grouping & Fixedehader</h4>
            </div>
            <StickyHeadTable />
          </div>
          <div className="n20-box">
            <div className="bb-dashed-n40 flex flex-col sm:flex-row sm:justify-between items-center justify-center gap-4">
              <h4>Collapsible Table</h4>
            </div>
            <CollapsibleTable />
          </div>
        </div>
      </section>
    </div>
  )
}

export default TablePage
