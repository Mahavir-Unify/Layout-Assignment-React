import MainContent from "./MainContent"
import Sidebar from "./Sidebar"

const Bottom = () => {
  return (
    <div className="flex">
      <Sidebar />
      <MainContent />
    </div>
  )
}

export default Bottom
