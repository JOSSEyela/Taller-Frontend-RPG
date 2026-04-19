import { ArrowRight, MapPin } from "lucide-react";
import { mapData } from '../data/mapData';
import { useGameStore } from '../store/gameStore';

export default function Map() {
  const currentLocationId = useGameStore((state) => state.currentLocationId);

  return (
    <div className="
      max-w-3xl mx-auto p-6 min-h-screen
      bg-gradient-white
      dark:from-black dark:via-gray-900 dark:to-black
      transition-colors duration-500
    ">

      <h1 className="
        text-4xl font-bold mb-8
        text-stone-800 dark:text-amber-200
      ">
        Mapa del Mundo
      </h1>

      <div className="space-y-6">
        {mapData.map((sala) => {
          const isActive = sala.id === currentLocationId;

          return (
            <div
              key={sala.id}
              className={`
                p-5 rounded-xl border transition-all duration-300 shadow-md
                backdrop-blur-sm
                ${
                  isActive
                    ? "border-yellow-400 bg-yellow-200/40 dark:bg-yellow-900/30"
                    : "border-stone-300 bg-white/60 dark:border-gray-700 dark:bg-black/40"
                }
              `}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="
                    text-2xl font-bold flex items-center gap-2
                    text-stone-800 dark:text-amber-100
                  ">
                    {isActive && (
                      <MapPin className="w-5 h-5 text-yellow-500" />
                    )}
                    {sala.nombre}
                  </h2>

                  <p className="
                    mt-1
                    text-stone-600 dark:text-gray-300
                  ">
                    {sala.descripcion}
                  </p>
                </div>

                {isActive && (
                  <span className="
                      px-3 py-1 text-xs font-bold rounded-full
                      bg-yellow-500 text-black
                    ">
                      ACTUAL
                  </span>
                )}
              </div>

              <div className="mt-4">
                <p className="
                  text-sm mb-2
                  text-stone-500 dark:text-gray-400
                ">
                  Conexiones
                </p>

                <ul className="grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(sala.direcciones).map(([dir, conecta]) => {
                    const isBlocked = !conecta;

                    return (
                      <li
                        key={dir}
                        className={`
                          flex items-center gap-2 px-3 py-2 rounded
                          transition
                          ${
                            isBlocked
                              ? "bg-gray-200 text-gray-500 dark:bg-gray-800/40"
                              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200"
                          }
                        `}
                      >
                          <ArrowRight className="w-4 h-4" />
                          <span className="capitalize">
                            {dir}
                          </span>
                          <span className="ml-auto text-xs">
                            {conecta ?? "bloqueado"}
                          </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}