import { useEffect } from "react";
import { usePokemonStore } from "../store/store";
import CardList from "../components/CardList";

const Entities = () => {
  const { pokemons, page, totalPages, fetchPokemons, loading } = usePokemonStore();

  useEffect(() => {
    fetchPokemons(page);
  }, [page]);

  return (
    <>
      <h2 className="fw-bold mb-4">Pokemons</h2>

      {loading && <p>Cargando...</p>}

      <CardList items={pokemons} />

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          className="btn btn-secondary"
          onClick={() => fetchPokemons(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <button
          className="btn btn-primary"
          onClick={() => fetchPokemons(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Entities;
