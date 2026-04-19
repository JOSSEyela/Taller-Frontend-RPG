import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MapPin } from "lucide-react";
import { mapData } from '../data/mapData';
import { useGameStore } from '../store/gameStore';

export default function Game() {
  const currentLocationId = useGameStore((state) => state.currentLocationId);
  const move = useGameStore((state) => state.move);

  const directionIcons = {
    norte: ArrowUp,
    sur: ArrowDown,
    este: ArrowRight,
    oeste: ArrowLeft,
  };

  const currentRoom = mapData.find((room) => room.id === currentLocationId);

  const handleMove = (direction) => {
    move(direction, mapData);
  };

  if (!currentRoom) {
    return (
      <div className="text-center text-red-500 mt-10">
        Sala no encontrada
      </div>
    );
  }

  const directions = ['norte', 'sur', 'este', 'oeste'];

  return (
    <div className="
      max-w-2xl mx-auto p-6 min-h-screen
      bg-gradient-white
      dark:from-black dark:via-gray-900 dark:to-black
      transition-colors duration-500
    ">

      <h1 className="
        text-4xl font-bold mb-2 flex items-center gap-2
        text-stone-800 dark:text-amber-200
      ">
        <MapPin className="w-6 h-6 text-yellow-500" />
        {currentRoom.nombre}
      </h1>

      <p className="
        text-lg mb-8
        text-stone-700 dark:text-gray-300
      ">
        {currentRoom.descripcion}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">

        {directions.map((direction) => {
          const hasPath = currentRoom.direcciones[direction] !== null;
          const Icon = directionIcons[direction];

          return (
            <button
              key={direction}
              onClick={() => handleMove(direction)}
              disabled={!hasPath}
              className={`
                flex items-center justify-center gap-2 py-3 px-4
                font-bold rounded transition border
                ${
                  hasPath
                    ? "bg-green-600 hover:bg-green-700 text-white border-green-700"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed border-gray-400 dark:bg-gray-800 dark:text-gray-500 dark:border-gray-700"
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {direction.charAt(0).toUpperCase() + direction.slice(1)}
            </button>
          );
        })}

      </div>

      <div className="
        text-center text-sm
        text-stone-600 dark:text-gray-400
      ">
        Ubicación actual:{" "}
        <span className="font-bold text-stone-800 dark:text-amber-200">
          {currentLocationId}
        </span>
      </div>

    </div>
  );
}