import { Link, useParams } from 'react-router-dom';
import PokemonTypeBadge from '../components/PokemonTypeBadge.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { usePokemonDetails } from '../hooks/usePokemonDetails.js';
import { getThemeByTypes } from '../services/pokemonTheme.js';

const statLabels = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Ataque especial',
  'special-defense': 'Defesa especial',
  speed: 'Velocidade',
};

export default function PokemonDetails() {
  const { name } = useParams();
  const { error, loading, pokemon } = usePokemonDetails(name);

  if (loading) {
    return (
      <div className="page">
        <StatusMessage
          title="Carregando detalhes..."
          message="Consultando dados completos na PokéAPI."
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <StatusMessage
          title="Não encontramos esse Pokémon"
          message={error}
          action={<Link className="button-link" to="/">Voltar ao catálogo</Link>}
        />
      </div>
    );
  }

  const theme = getThemeByTypes(pokemon.types);

  return (
    <div
      className="page detail-page"
      style={{
        '--pokemon-main': theme.main,
        '--pokemon-glow': theme.glow,
        '--pokemon-secondary': theme.secondary,
        '--pokemon-shadow': theme.shadow,
      }}
    >
      <Link className="back-link" to="/">Voltar ao catálogo</Link>

      <section className="details-panel">
        <div className="details-visual">
          <span className="pokemon-number">#{String(pokemon.id).padStart(3, '0')}</span>
          <img src={pokemon.image} alt={`Imagem oficial de ${pokemon.name}`} />
        </div>

        <div className="details-info">
          <h1>{pokemon.name}</h1>

          <div className="type-list">
            {pokemon.types.map((type) => (
              <PokemonTypeBadge key={type} type={type} />
            ))}
          </div>

          <div className="info-grid">
            <article>
              <span>Altura</span>
              <strong>{pokemon.height.toFixed(1)} m</strong>
            </article>
            <article>
              <span>Peso</span>
              <strong>{pokemon.weight.toFixed(1)} kg</strong>
            </article>
          </div>

          <section className="detail-block">
            <h2>Habilidades</h2>
            <ul className="pill-list">
              {pokemon.abilities.map((ability) => (
                <li key={ability}>{ability}</li>
              ))}
            </ul>
          </section>

          <section className="detail-block">
            <h2>Estatísticas base</h2>
            <div className="stats-list">
              {pokemon.stats.map((stat) => (
                <div className="stat-row" key={stat.name}>
                  <span>{statLabels[stat.name] || stat.name}</span>
                  <div className="stat-bar" aria-hidden="true">
                    <span style={{ width: `${(Math.min(stat.value, 160) / 160) * 100}%` }} />
                  </div>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
