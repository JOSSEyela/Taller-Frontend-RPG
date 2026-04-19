import { create } from 'zustand';

export const useGameStore = create((set) => ({
  playerName: '',
  currentLocationId: 'entrada',

  setPlayerName: (name) => set({ playerName: name }),

  move: (direction, mapData) => set((state) => {
    const currentRoom = mapData.find((room) => room.id === state.currentLocationId);
    if (!currentRoom) return state;
    const nextLocationId = currentRoom.direcciones[direction];
    if (nextLocationId) {
      return { currentLocationId: nextLocationId };
    }
    return state;
  }),

  reset: () => set({ playerName: '', currentLocationId: 'entrada' }),
}));
