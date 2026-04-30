import { Link } from 'react-router-dom';
import PokemonTypeBadge from './PokemonTypeBadge.jsx';

export default function PokemonCard({ pokemon }) {
  return (
    <Link className="pokemon-card" to={`/pokemon/${pokemon.name}`}>
      <span className="pokemon-number">#{String(pokemon.id).padStart(3, '0')}</span>
      <img src={pokemon.image} alt={`Imagem oficial de ${pokemon.name}`} />
      <h3>{pokemon.name}</h3>
      <div className="type-list">
        {pokemon.types.map((type) => (
          <PokemonTypeBadge key={type} type={type} />
        ))}
      </div>
    </Link>
  );
}
