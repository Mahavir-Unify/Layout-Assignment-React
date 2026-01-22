const Grid = () => {
  return (
    <div className="h-96 bg-neutral-100 rounded-xl overflow-hidden">
      <div className="w-full h-1/2 bg-neutral-200"></div>

      <div className="ml-3 mt-3 flex flex-col gap-2">
        <div className="w-3/4 h-5 bg-neutral-200 rounded"></div>
        <div className="w-1/2 h-4 bg-neutral-200 rounded"></div>
        <div className="w-1/3 h-6 bg-neutral-300 rounded mt-2"></div>
      </div>
    </div>
  )
}


export default Grid
