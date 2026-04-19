# Dungeon Navigator - RPG

Sistema de navegacion para un juego de rol (RPG) utilizando React Router v7 
para el manejo de pantallas y Zustand para controlar la ubicacion del jugador.

## Requisitos Cumplidos

- React Router v7 para navegacion de pantallas
- Zustand para estado global (playerName, currentLocationId, move)
- Context API para tema oscuro/claro
- Tailwind CSS para estilos
- Proteccion de rutas (/game y /map requieren nombre de jugador)
- 5 salas del calabozo con sistema de navegacion

## Instalacion

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre http://localhost:5173 en tu navegador.

## Rutas

- `/` - Pantalla de inicio (formulario de nombre)
- `/game` - Pantalla de exploracion (nombre y descripcion de sala actual)
- `/map` - Vista del mapa (lista de todas las salas)

## Estructura

```
src/
  components/
    Layout.jsx        - Componente envolvente con Navbar
    Navbar.jsx        - Barra de navegacion con toggle de tema
    ProtectedRoute.jsx - Protege rutas que requieren nombre
  pages/
    Home.jsx          - Formulario inicial
    Game.jsx          - Pantalla de exploración
    Map.jsx           - Vista del mapa
  store/
    gameStore.js      - Store de Zustand
  context/
    ThemeContext.jsx  - Tema oscuro/claro
  data/
    mapData.js        - JSON con las 5 salas
  App.jsx             - Definicion de rutas
  main.jsx            - Punto de entrada
  index.css           - Estilos globales
```

## Caracteristicas

- Sistema de movimiento entre salas
- 4 botones de direccion (Norte, Sur, Este, Oeste)
- Los botones se deshabilitan si no hay conexion en esa direccion
- Tema oscuro/claro que persiste en localStorage
- Proteccion de rutas automatica

## Autor

JORGE
