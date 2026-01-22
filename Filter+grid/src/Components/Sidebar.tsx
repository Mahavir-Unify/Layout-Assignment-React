const Sidebar = () => {
  return (
    <div className="w-72 h-screen border-r border-neutral-200 p-6 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
            <div className="h-5 w-20 bg-neutral-300 rounded"></div>
            <div className="h-10 bg-neutral-100 rounded"></div>
        </div>
            
        <div className="flex flex-col gap-2">
            <div className="h-5 w-24 bg-neutral-300 rounded"></div>
            <div className="h-2 bg-neutral-200 rounded-full"></div>
        </div>

        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
                <div className="h-6 bg-neutral-100 rounded"></div>
                <div className="h-6 bg-neutral-100 rounded"></div>
                <div className="h-6 bg-neutral-100 rounded"></div>
            </div>
        </div>

        <div className="flex flex-col gap-2">
            <div className="h-5 w-28 bg-neutral-300 rounded"></div>
            <div className="flex flex-col gap-2">
                <div className="h-6 bg-neutral-100 rounded"></div>
                <div className="h-6 bg-neutral-100 rounded"></div>
            </div>
        </div>
    </div>
  )
}

export default Sidebar
