const Row = () => {
  return (
    <div className="h-12 border-b border-gray-200 px-2 flex items-center gap-3">
      <div className="h-5 w-5 rounded bg-neutral-200"></div>
      <div className="h-5 w-5 rounded bg-neutral-200"></div>
      <div className="h-5 w-32 rounded bg-neutral-200"></div>
      <div className="h-5 flex-1 rounded bg-neutral-100"></div>
      <div className="h-5 w-16 rounded bg-neutral-100"></div>
    </div>
  );
};

export default Row;
