import GridElement from "./GridElement"

const MainContent = () => {
  return (
    <div className="flex h-screen w-full flex-col p-6">
      <div className="flex justify-between items-center">
        <div className="h-6 w-48 bg-neutral-200 rounded"></div>
        <div className="h-8 w-32 bg-neutral-100 rounded"></div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-5">
        <GridElement />
        <GridElement />
        <GridElement />
        <GridElement />
        <GridElement />
        <GridElement />
    </div>

    </div>
  )
}

export default MainContent
