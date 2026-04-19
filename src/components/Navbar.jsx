import { Home, Map, Moon, Sun, Swords } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="
      px-4 py-3 border-b
      bg-amber-100 text-stone-800 border-amber-300
      dark:bg-gray-900 dark:text-white dark:border-gray-700
      transition-colors duration-300
    ">

      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex gap-6">

          <Link
            to="/"
            className="flex items-center gap-2 hover:text-yellow-600 dark:hover:text-yellow-300 transition"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>

          <Link
            to="/game"
            className="flex items-center gap-2 hover:text-yellow-600 dark:hover:text-yellow-300 transition"
          >
            <Swords className="w-4 h-4" />
            Explorar
          </Link>

          <Link
            to="/map"
            className="flex items-center gap-2 hover:text-yellow-600 dark:hover:text-yellow-300 transition"
          >
            <Map className="w-4 h-4" />
            Mapa
          </Link>

        </div>

        <button
          onClick={toggleTheme}
          className="
            p-2 rounded-full border transition
            bg-white border-stone-300
            hover:bg-stone-200
            dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700
          "
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-stone-700" />
          )}
        </button>

      </div>
    </nav>
  );
}