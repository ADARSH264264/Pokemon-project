import axios from "axios";
import { useEffect, useState } from "react";
import './PokemonList.css';

function PokemonList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function downloadPokemons() {
    try {
      const response = await axios.get('https://pokeapi.co/api/v2/pokemon');
      const pokemonResults = response.data.results;

      const pokemonResultsPromise = pokemonResults.map((pokemon) =>
        axios.get(pokemon.url)
      );

      const pokemonData = await Promise.all(pokemonResultsPromise);

      const finalData = pokemonData.map((pokeData) => {
        const pokemon = pokeData.data;
        return {
          name: pokemon.name,
          image:
            pokemon.sprites.other?.dream_world?.front_default ||
            pokemon.sprites.front_default,
          types: pokemon.types.map((t) => t.type.name),
        };
      });

      setPokemonList(finalData);

      // yahi pe log karo
      console.log("Pokemons downloaded:", finalData);

      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    async function fetchData() {
      await downloadPokemons();
    }
    fetchData();
  }, []);

  // state update hone ke baad log karne ke liye
  useEffect(() => {
    if (pokemonList.length > 0) {
      console.log("PokemonList from state:", pokemonList);
    }
  }, [pokemonList]);

  return (
  <div className="pokemon-List-wrapper">
    <h2>Pokemon List</h2>

    {isLoading ? (
      <p>Loading...</p>
    ) : (
      <div className="pokemon-grid">
        {pokemonList.map((pokemon, index) => (
          <div key={index} className="pokemon-card">
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <p>Types: {pokemon.types.join(", ")}</p>
          </div>
        ))}
      </div>
    )}
  </div>
);
}

export default PokemonList;
