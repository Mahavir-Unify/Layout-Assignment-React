const Sidebar = () => {
  return (
    <div className="w-64 border-r border-gray-200 p-4 flex flex-col overflow-auto">
      <div className="pb-4">
        <div className="h-12 rounded bg-neutral-900"></div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="h-10 rounded bg-neutral-200"></div>
        <div className="h-10 rounded bg-neutral-100"></div>
        <div className="h-10 rounded bg-neutral-100"></div>
        <div className="h-10 rounded bg-neutral-100"></div>

        <div className="h-px my-2 bg-neutral-200"></div>

        <div className="h-10 rounded bg-neutral-100"></div>
        <div className="h-10 rounded bg-neutral-100"></div>
      </div>
    </div>
  );
};

export default Sidebar;
