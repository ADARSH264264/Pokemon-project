import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './PokemonDetails.css';
function PokemonDetails() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState({});

  async function downloadPokemons() {
    try {
      const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = response.data;

      setPokemon({
        name: data.name,
        image: data.sprites.other?.dream_world?.front_default || data.sprites.front_default,
        weight: data.weight,
        height: data.height,
        types: data.types.map(t => t.type.name)
      });

      console.log(data);
    } catch (error) {
      console.error("Error fetching pokemon:", error);
    }
  }

  useEffect(() => {
    downloadPokemons();
  }, [id]);

  return (
    <div className="pokemon-details-wrapper">
      <h2 className="pokemon-name">Name: {pokemon.name}</h2>
      <img className="pokemon-image" src={pokemon.image} alt={pokemon.name} />
      <div>Height: {pokemon.height}</div>
      <div>Weight: {pokemon.weight}</div>
      <div className="pokemon-types">
        {pokemon.types?.map((t, index) => (
          <div key={index}>{t}</div>
        ))}
      </div>
    </div>
  );
}

export default PokemonDetails;
