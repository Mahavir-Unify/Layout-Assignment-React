const Profile = () => {
  return (
    <div className="w-screen h-44 bg-neutral-100 border-b flex items-center justify-start">
      <div className="h-20 w-20 ml-5 bg-neutral-300 rounded-full"></div>

      <div className="ml-5 flex flex-col gap-3">
        <div className="h-8 w-64 bg-neutral-300 rounded"></div>
        <div className="h-5 w-96 bg-neutral-200 rounded"></div>

        <div className="flex gap-3">
          <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
          <div className="h-8 w-28 bg-white rounded border border-neutral-300"></div>
        </div>
      </div>

    </div>
  )
}

export default Profile
