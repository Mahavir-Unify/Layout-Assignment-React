const Navbar = () => {
  return (
    <div className="w-screen h-14 flex justify-between border-b items-center">
      <div className="ml-5 flex gap-4 items-center">
        <div className="w-8 h-8 rounded bg-neutral-300"></div>
        <div className="h-6 w-48 bg-neutral-200 rounded"></div>
      </div>

      <div className="flex gap-4 mr-5">
        <div className="h-8 w-20 bg-neutral-100 rounded"></div>
        <div className="h-8 w-20 bg-neutral-900 rounded"></div>
      </div>
    </div>
  )
}

export default Navbar
