export default function StatsCard() {
  return (
    <div className="w-[360px] bg-white rounded-3xl shadow-[var(--shadow-soft)] p-5 -mt-6 relative z-10">
      <div className="bg-black text-white rounded-2xl px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏃‍♂️</span>
          <div className="leading-tight">
            <p className="font-medium">Running</p>
            <p className="text-xs text-gray-300">3000 meters per day</p>
          </div>
        </div>
        <div className="h-2 w-28 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full w-3/4" style={{ background: "var(--color-primary, #FFB800)" }} />
        </div>
      </div>

      <div className="mt-5">
        <p className="text-gray-500 mb-3">Today</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center bg-white border rounded-2xl py-3">
            <p className="text-lg font-semibold">2.03</p>
            <p className="text-xs text-gray-500">Kilometer</p>
          </div>
          <div className="text-center bg-white border rounded-2xl py-3">
            <p className="text-lg font-semibold">15</p>
            <p className="text-xs text-gray-500">minutes</p>
          </div>
          <div className="text-center bg-white border rounded-2xl py-3">
            <p className="text-lg font-semibold">75</p>
            <p className="text-xs text-gray-500">Calories</p>
          </div>
        </div>
      </div>
    </div>
  );
}
