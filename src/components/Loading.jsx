function Loading() {
  return (
    <div className="flex-1 flex items-center justify-center bg-amber-50">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-t-amber-500 border-b-amber-500 border-l-amber-300 border-r-amber-300 rounded-full animate-spin mb-4"></div>
        <p className="text-lg font-semibold text-amber-400">Loading</p>
      </div>
    </div>
  );
}

export default Loading;
