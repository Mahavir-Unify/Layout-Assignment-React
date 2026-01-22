const LeftBar = () => {
  return (
    <div className="w-96 h-screen flex flex-col justify-between bg-white border-r-2 border-gray-100">
      <div className="space-y-4 p-4">
        <div className="h-10 bg-gray-300/70 rounded"></div>
        <div className="h-10 bg-gray-300/55 rounded"></div>
        <div className="h-10 bg-gray-300/40 rounded"></div>
        <div className="h-10 bg-gray-300/25 rounded"></div>
        <div className="h-10 bg-gray-300/20 rounded"></div>
      </div>
      <div className="h-12 bg-black mx-4 my-5 rounded"></div>
    </div>
  )
}

export default LeftBar
