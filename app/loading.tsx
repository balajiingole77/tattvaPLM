export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="bg-slate-200 h-72 w-full" />
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-6">
        <div className="h-8 bg-slate-200 rounded w-1/3" />
        <div className="h-4 bg-slate-200 rounded w-2/3" />
        <div className="h-4 bg-slate-200 rounded w-1/2" />
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-slate-200 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
