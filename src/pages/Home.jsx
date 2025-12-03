import { usePokemonStore } from "../store/store";
import { useEffect } from "react";
import CardList from "../components/CardList";

const Home = () => {
  const { pokemons, fetchPokemons } = usePokemonStore();

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <>
      <div className="text-center mb-5">
        <h1 className="fw-bold display-4">Bienvenido a PokéSPA</h1>
        <p className="lead">Explora Pokémon usando Zustand + Routing</p>
        <img
          src="https://assets.pokemon.com/assets/cms2/img/pokedex/full/025.png"
          width={200}
        />
      </div>

      <CardList items={pokemons.slice(0, 6)} />
    </>
  );
};

export default Home;
