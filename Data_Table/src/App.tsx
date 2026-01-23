import DataTableHeader from './components/DataTableHeader'
import DataTableMiddle from './components/DataTableMiddle'
import Table from './components/Table'
import DataTableFooter from './components/DataTableFooter'

const App = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <DataTableHeader/>
      <DataTableMiddle/>
      <Table/>
      <DataTableFooter/>
    </div>
  )
}

export default App
