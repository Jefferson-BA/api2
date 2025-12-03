import { create } from "zustand";

export const usePokemonStore = create((set) => ({
  pokemons: [],
  page: 1,
  totalPages: 0,
  loading: false,
  error: null,

  fetchPokemons: async (page = 1) => {
    set({ loading: true, error: null });

    const limit = 12;
    const offset = (page - 1) * limit;

    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
      );
      const data = await res.json();

      set({
        pokemons: data.results,
        page,
        totalPages: Math.ceil(1300 / limit),
        loading: false
      });
    } catch (err) {
      set({ error: "Error al obtener pokemons", loading: false });
    }
  }
}));
