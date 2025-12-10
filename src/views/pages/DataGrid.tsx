import BreadCrumb from '@/components/shared/BreadCrumb'
import CustomSelect from '@/components/shared/CustomSelect'
import { DataGrid, GridColDef, GridRowsProp } from '@mui/x-data-grid'
const basicGrid: GridRowsProp = [
  {
    id: '@Legolas136',
    firstName: 'Greg',
    lastName: 'Warren',
    age: 20,
    fullName: 'Greg Warren'
  },
  {
    id: '@CoolID37',
    firstName: 'Cameron',
    lastName: 'Lane',
    age: 30,
    fullName: 'Cameron Lane'
  },
  {
    id: '@n.flanders',
    firstName: 'Arlene',
    lastName: 'Edwards',
    age: 21,
    fullName: 'Arlene Edwards'
  },
  {
    id: '@unicornprinces',
    firstName: 'Colleen',
    lastName: 'Hawkins',
    age: 80,
    fullName: 'Colleen Hawkins'
  },
  {
    id: '@tolkeinJPR',
    firstName: 'Ann',
    lastName: 'Edwards',
    age: 40,
    fullName: 'Ann Edwards'
  },
  {
    id: '@TooCoolforSchool',
    firstName: 'Ronald',
    lastName: 'Lane',
    age: 20,
    fullName: 'Ronale Lane'
  },
  {
    id: '@halflepuff2020',
    firstName: 'Gladys',
    lastName: 'Warren',
    age: 20,
    fullName: 'Gladys Warren'
  },
  {
    id: '@HomerJ.Simpson',
    firstName: 'Arlene',
    lastName: 'Richards',
    age: 20,
    fullName: 'Arlene Rechards'
  },
  {
    id: '@Bob.smith',
    firstName: 'Mitchell',
    lastName: 'Hawkins',
    age: 50,
    fullName: 'Mitchell Hawkins'
  }
]

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', flex: 1 },
  { field: 'firstName', headerName: 'First Name', flex: 1 },
  { field: 'lastName', headerName: 'Last Name', flex: 1 },
  { field: 'age', headerName: 'Age', flex: 1 },
  { field: 'fullName', headerName: 'Full Name', flex: 1 }
]
const customGrid: GridRowsProp = [
  {
    id: '1',
    fullName: 'Jenny Wilson',
    email: 'jenny.wilson@example.com',
    lastLogin: '24/06/2024, 10:00 AM',
    rating: 2.5,
    status: 'Online',
    performance: '90%'
  },
  {
    id: '2',
    fullName: 'Cody Fisher',
    email: 'cody.fisher@example.com',
    lastLogin: '24/06/2024, 10:00 AM',
    rating: 3,
    status: 'Online',
    performance: '85%'
  },
  {
    id: '3',
    fullName: 'Dianne Russell',
    email: 'dianne.russell@example.com',
    lastLogin: '23/06/2024, 10:00 AM',
    rating: 4,
    status: 'Offline',
    performance: '95%'
  },
  {
    id: '4',
    fullName: 'Bessie Cooper',
    email: 'bessie.cooper@example.com',
    lastLogin: '22/06/2024, 10:00 AM',
    rating: 3.5,
    status: 'Offline',
    performance: '80%'
  },
  {
    id: '5',
    fullName: 'Wade Warren',
    email: 'wade.warren@example.com',
    lastLogin: '20/06/2024, 10:00 AM',
    rating: 4,
    status: 'Online',
    performance: '78%'
  },
  {
    id: '6',
    fullName: 'Jane Cooper',
    email: 'jane.cooper@example.com',
    lastLogin: '20/06/2024, 10:00 AM',
    rating: 2,
    status: 'Offline',
    performance: '70%'
  },
  {
    id: '7',
    fullName: 'Jacob Jones',
    email: 'jacob.jones@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '8',
    fullName: 'Jenny Wilson',
    email: 'jenny.wilson2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '9',
    fullName: 'Cody Fisher',
    email: 'cody.fisher2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Offline',
    performance: '95%'
  },
  {
    id: '10',
    fullName: 'Dianne Russell',
    email: 'dianne.russell2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '11',
    fullName: 'Bessie Cooper',
    email: 'bessie.cooper2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '12',
    fullName: 'Wade Warren',
    email: 'wade.warren2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '13',
    fullName: 'Jane Cooper',
    email: 'jane.cooper2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '14',
    fullName: 'Jacob Jones',
    email: 'jacob.jones2@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '15',
    fullName: 'Jacob Jones',
    email: 'jacob.jones3@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  },
  {
    id: '16',
    fullName: 'Jacob Jones',
    email: 'jacob.jones4@example.com',
    lastLogin: '19/06/2024, 10:00 AM',
    rating: 4.5,
    status: 'Online',
    performance: '95%'
  }
]

const customColumns: GridColDef[] = [
  { field: 'fullName', headerName: 'Full Name', flex: 1, disableColumnMenu: true },
  { field: 'email', headerName: 'Email', flex: 1, disableColumnMenu: true },
  { field: 'lastLogin', headerName: 'Last Login', flex: 1, disableColumnMenu: true },
  {
    field: 'rating',
    headerName: 'Rating',
    flex: 1,
    disableColumnMenu: true,
    renderCell(params) {
      const stars = []
      for (let i = 0; i < 5; i++) {
        if (i < params.value) {
          stars.push(<i key={i} className="las la-star text-yellow-500"></i>)
        } else {
          stars.push(<i key={i} className="lar la-star text-gray-500"></i>)
        }
      }
      return <span className="text-xl">{stars}</span>
    }
  },
  {
    field: 'status',
    headerName: 'Status',
    flex: 1,
    disableColumnMenu: true,
    renderCell(params) {
      return <span className={`px-3 py-1.5 rounded-full text-xs ${params.value === 'Online' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>{params.value}</span>
    }
  },
  {
    field: 'performance',
    headerName: 'Performance',
    flex: 1,
    disableColumnMenu: true,
    renderCell(params) {
      return (
        <div className="flex items-center gap-2 h-full w-full">
          <span>{params.value}</span>
          <div className="h-1 w-20 rounded-full bg-neutral-40 dark:bg-neutral-300">
            <div className={`h-1 rounded-full bg-primary-300`} style={{ width: params.value }}></div>
          </div>
        </div>
      )
    }
  }
]

const DataTable = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="DataGrid" items={['Pages', 'DataGrid']} />
      <section className="white-box">
        <div className="flex flex-col gap-10 lg:gap-[60px]">
          {/* <!-- Basic --> */}
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Basic</h4>
            <div className="overflow-x-auto">
              <DataGrid rows={basicGrid} columns={columns} checkboxSelection />
            </div>
          </div>
          {/* <!-- Custom --> */}
          <div className="n20-box">
            <div className="bb-dashed-n40 flex justify-between items-center">
              <h4>Custom</h4>
              <div className="flex items-center gap-3">
                <span>Sort By : </span>
                <CustomSelect
                  options={[
                    { label: 'Last 15 Days', value: 'day' },
                    { label: 'Last 1 Month', value: 'week' },
                    { label: 'Last 6 Month', value: 'year' }
                  ]}
                  onChange={(value) => {
                    console.log(value)
                  }}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <DataGrid checkboxSelection rows={customGrid} columns={customColumns} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DataTable
