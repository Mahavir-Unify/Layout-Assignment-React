import LeftBar from "./components/LeftBar.tsx"
import MainContent from "./components/MainContent.tsx"
import RightBar from "./components/RightBar.tsx"

const App = () => {
  return (
    <div className= "flex justify-space-between">
      <LeftBar></LeftBar>
      <MainContent></MainContent>
      <RightBar></RightBar>
    </div>
  )
}

export default App
