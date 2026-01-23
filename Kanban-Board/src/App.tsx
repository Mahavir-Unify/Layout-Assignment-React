import Header from './components/Header'
import Cont from './components/Cont'

const App = () => {
  return (
    <div className='min-h-screen flex flex-col border-2' >
      <Header/>
      <div className='h-230 flex gap-4 py-5 px-7'>
            <Cont/>
            <Cont/>
            <Cont/>
            <Cont/>
            <Cont/>
      </div>
    </div>
  )
}

export default App
