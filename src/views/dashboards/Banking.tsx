import BalanceStats from '@/components/dashboards/banking/BalanceStats'
import Contacts from '@/components/dashboards/banking/Contacts'
import ExpenseCategory from '@/components/dashboards/banking/ExpenseCategory'
import Invite from '@/components/dashboards/banking/Invite'
import RecentTransactions from '@/components/dashboards/banking/RecentTransactions'
import Stats from '@/components/dashboards/banking/Stats'
import QuickTransfer from '@/components/dashboards/crypto/QuickTransfer'

const Banking = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      {/*  statistics  */}
      <Stats />

      {/*  Balance statictics  */}
      <BalanceStats />

      {/*  Quick Transfer  */}
      <div className="col-span-12 lg:col-span-5 xxl:col-span-4">
        <QuickTransfer />
      </div>

      {/*  Expenses Categories  */}
      <ExpenseCategory />

      {/*  Contacts  */}
      <Contacts />

      {/*  recent transitions  */}
      <RecentTransactions />

      {/*  Invite friends and earn  */}
      <Invite />
    </div>
  )
}

export default Banking
