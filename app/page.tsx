import MapView from "./components/MapView";
import StatsCard from "./components/StatsCard";

export default function Page() {
  return (
    <main className="p-6">
      {/* teléfono */}
      <div className="mx-auto w-[420px] max-w-[92vw] rounded-[calc(var(--radius-3xl)+.5rem)] bg-white shadow-[var(--shadow-card)] p-5">
        {/* marco interior */}
        <div className="rounded-[var(--radius-3xl)] bg-[#f8fafc] p-4">
          {/* MAPA */}
          <div className="relative">
            <div className="rounded-[var(--radius-3xl)] overflow-hidden">
              <MapView />
            </div>

            {/* botón atrás */}
            <button className="absolute left-4 top-4 h-9 w-9 rounded-full bg-white/95 shadow-[var(--shadow-soft)] grid place-items-center text-black">
              ←
            </button>

            {/* chip 2.03 Km */}
            <div className="absolute left-6 bottom-6 bg-[var(--color-primary)] text-black font-semibold px-4 py-2 rounded-2xl shadow-[var(--shadow-soft)]">
              <span className="bg-black/10 mr-2 rounded-full px-2 py-[2px]"></span>
              2.03 <span className="text-sm opacity-80 ml-1">Km</span>
            </div>
          </div>

          {/* tarjeta negra RUNNING */}
          <div className="mt-5 bg-[#111] text-white rounded-[1.25rem] p-5 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/10 grid place-items-center">🏃‍♂️</div>
              <div className="flex-1">
                <p className="font-medium">Running</p>
                <p className="text-xs text-gray-300">3000 meters per day</p>
              </div>
            </div>

            <div className="mt-4 h-[6px] w-full rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-3/4 bg-[var(--color-primary)]"></div>
            </div>
          </div>

          {/* TODAY */}
          <div className="mt-5 rounded-[1.25rem] bg-white p-5 shadow-[var(--shadow-soft)]">
            <p className="text-gray-500 mb-3">Today</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-blue-50 grid place-items-center">📍</div>
                <div className="font-semibold">2.03</div>
                <div className="text-xs text-gray-500">Kilometer</div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-blue-50 grid place-items-center">⏱️</div>
                <div className="font-semibold">15</div>
                <div className="text-xs text-gray-500">minutes</div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-blue-50 grid place-items-center">🔥</div>
                <div className="font-semibold">75</div>
                <div className="text-xs text-gray-500">Calories</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
