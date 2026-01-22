import MainContent from "./MainContent"
import RightBar from "./RightBar"

const Bottom = () => {
  return (
    <div className="flex justify-between">
      <MainContent />
      <RightBar />
    </div>
  )
}

export default Bottom
