import BreadCrumb from '@/components/shared/BreadCrumb'
import TransferList from '@/components/transfer-list/Basic'
import SelectAllTransferList from '@/components/transfer-list/Enhanced'

const TransferListPage = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Transfer List" items={['Components', 'Transfer List']} />
      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 flex flex-col gap-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Simple</h4>
              <TransferList />
            </div>

            <div className="n20-box">
              <h4 className="bb-dashed-n40">Enhanced</h4>
              <SelectAllTransferList />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TransferListPage
