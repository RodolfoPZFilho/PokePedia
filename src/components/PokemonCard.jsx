import { Link } from 'react-router-dom';
import { getThemeByTypes } from '../services/pokemonTheme.js';
import PokemonTypeBadge from './PokemonTypeBadge.jsx';

export default function PokemonCard({ pokemon }) {
  const theme = getThemeByTypes(pokemon.types);

  return (
    <Link
      className="pokemon-card"
      style={{
        '--pokemon-main': theme.main,
        '--pokemon-glow': theme.glow,
        '--pokemon-secondary': theme.secondary,
      }}
      to={`/pokemon/${pokemon.name}`}
    >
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
