import axios from "axios";
import { useEffect, useState } from "react";
import './PokemonList.css';
import { Link } from "react-router-dom";
function PokemonList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [offset, setOffset] = useState(0); // for pagination
  const limit = 20; // number of Pokémon per page

  async function downloadPokemons() {
    setIsLoading(true);
    try {
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
      const results = response.data.results;

      const pokemonData = await Promise.all(
        results.map(p => axios.get(p.url))
      );

      const finalData = pokemonData.map(pokeData => {
        const pokemon = pokeData.data;
        return {
          name: pokemon.name,
          image: pokemon.sprites.other?.dream_world?.front_default || pokemon.sprites.front_default,
          types: pokemon.types.map(t => t.type.name),
        };
      });

      setPokemonList(finalData);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    downloadPokemons();
  }, [offset]);

  return (
    <div className="pokemon-List-wrapper">
      <h2>Pokemon List</h2>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="pokemon-grid">
{pokemonList.map((pokemon, index) => (
  <Link key={index} to={`/pokemon/${index + 1}`} style={{ textDecoration: "none", color: "black" }}>
    <div className="pokemon-card">
      <img src={pokemon.image} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
      <p>{pokemon.types.join(", ")}</p>
    </div>
  </Link>

            ))}
          </div>

          {/* Simple Pagination Buttons */}
          <div className="pagination">
            <button 
              onClick={() => setOffset(Math.max(0, offset - limit))} 
              disabled={offset === 0}
            >
              Previous
            </button>
            <button onClick={() => setOffset(offset + limit)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}

export default PokemonList;
