import { Crown, Swords, User } from "lucide-react";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

export default function Home() {
  const [name, setName] = useState('');
  const setPlayerName = useGameStore((state) => state.setPlayerName);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim().length >= 2) {
      setPlayerName(name.trim());
      navigate('/game');
    }
  };

  return (
    <div className="
      flex items-center justify-center min-h-screen
      bg-gradient-white
      dark:from-black dark:via-gray-900 dark:to-black
      transition-colors duration-500
    ">

      <div className="
        w-full max-w-md p-8 rounded-2xl shadow-2xl border backdrop-blur-md
        bg-white/70 border-amber-300
        dark:bg-black/60 dark:border-yellow-700/40
        transition-colors duration-500
      ">

        <h1 className="
          text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2
          text-stone-800 dark:text-amber-200
        ">
          <Crown className="w-6 h-6 text-yellow-500" />
          Dungeon Navigator
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="
              block mb-2
              text-stone-700 dark:text-amber-100
            ">
              Nombre del Héroe
            </label>

            <div className="relative">
              <User className="
                w-4 h-4 absolute left-3 top-3
                text-stone-500 dark:text-gray-400
              " />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ingresa tu nombre"
                className="
                  w-full pl-10 pr-4 py-2 rounded border outline-none
                  bg-white text-stone-900 border-stone-300
                  dark:bg-black/40 dark:text-white dark:border-gray-600
                  focus:border-yellow-500
                  transition-colors
                "
                minLength="2"
              />
            </div>
          </div>

          <button
            type="submit"
            className="
              w-full flex items-center justify-center gap-2
              font-bold py-2 px-4 rounded transition
              bg-yellow-600 hover:bg-yellow-700 text-black
              dark:bg-yellow-700 dark:hover:bg-yellow-600
            "
          >
            <Swords className="w-4 h-4" />
            Comenzar Aventura
          </button>

        </form>

      </div>
    </div>
  );
}