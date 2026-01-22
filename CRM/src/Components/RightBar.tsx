const RightBar = () => {
  return (
    <div className="w-80 h-svh border-l border-neutral-200 p-4 flex flex-col gap-4">
      <div className="h-6 w-24 bg-neutral-200 rounded"></div>

      <div className="p-3 bg-neutral-50 rounded-lg flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-4 w-full bg-neutral-200 rounded"></div>
          <div className="h-3 w-20 bg-neutral-100 rounded"></div>
        </div>
      </div>

      <div className="p-3 bg-neutral-50 rounded-lg flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-4 w-full bg-neutral-200 rounded"></div>
          <div className="h-3 w-20 bg-neutral-100 rounded"></div>
        </div>
      </div>

      <div className="p-3 bg-neutral-50 rounded-lg flex gap-3">
        <div className="h-8 w-8 bg-neutral-200 rounded-full shrink-0"></div>
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-4 w-full bg-neutral-200 rounded"></div>
          <div className="h-3 w-20 bg-neutral-100 rounded"></div>
        </div>
      </div>
    </div>
  )
}

export default RightBar
