import PokemonCard from '../components/PokemonCard.jsx';
import SearchFilters from '../components/SearchFilters.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { usePokemonCatalog } from '../hooks/usePokemonCatalog.js';

export default function Home() {
  const {
    error,
    filteredPokemon,
    loading,
    searchTerm,
    selectedType,
    setSearchTerm,
    setSelectedType,
    total,
    types,
  } = usePokemonCatalog();

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content hero-content-centered">
          <p className="eyebrow">PokéAPI Explorer</p>
          <h1>PokéPedia</h1>
        </div>

        <div className="hero-meta" aria-label="Resumo da aplicação">
          <p>
            Consulte Pokémon da primeira geração, filtre por tipo e veja
            detalhes completos direto da PokéAPI.
          </p>
          <div>
            <span>151 espécies</span>
            <span>Busca + filtros</span>
            <span>Rotas dinâmicas</span>
          </div>
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Catálogo</p>
            <h2>Pokémon encontrados</h2>
          </div>
          <span className="counter">{filteredPokemon.length} de {total}</span>
        </div>

        <SearchFilters
          searchTerm={searchTerm}
          selectedType={selectedType}
          types={types}
          onSearchChange={setSearchTerm}
          onTypeChange={setSelectedType}
        />

        {loading && (
          <StatusMessage
            title="Carregando Pokédex..."
            message="Buscando imagens, tipos e números na PokéAPI."
          />
        )}

        {!loading && error && (
          <StatusMessage title="Erro ao carregar" message={error} />
        )}

        {!loading && !error && filteredPokemon.length === 0 && (
          <StatusMessage
            title="Nenhum Pokémon encontrado"
            message="Altere o nome buscado ou selecione outro tipo."
          />
        )}

        {!loading && !error && filteredPokemon.length > 0 && (
          <div className="pokemon-grid">
            {filteredPokemon.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
