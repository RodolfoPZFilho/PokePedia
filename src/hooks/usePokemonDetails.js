import { useEffect, useMemo, useState } from 'react';
import { getPokemonDetails } from '../services/pokeApi';

export function usePokemonDetails(name) {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadPokemon() {
      try {
        setLoading(true);
        setError('');

        const data = await getPokemonDetails(name);

        if (isMounted) {
          setPokemon(data);
        }
      } catch {
        if (isMounted) {
          setError('Pokémon não encontrado ou indisponível no momento.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadPokemon();

    return () => {
      isMounted = false;
    };
  }, [name]);

  const formattedPokemon = useMemo(() => {
    if (!pokemon) return null;

    return {
      abilities: pokemon.abilities.map(({ ability }) => ability.name),
      height: pokemon.height / 10,
      id: pokemon.id,
      image:
        pokemon.sprites.other['official-artwork'].front_default ||
        pokemon.sprites.front_default,
      name: pokemon.name,
      stats: pokemon.stats.map(({ base_stat, stat }) => ({
        name: stat.name,
        value: base_stat,
      })),
      types: pokemon.types.map(({ type }) => type.name),
      weight: pokemon.weight / 10,
    };
  }, [pokemon]);

  return { error, loading, pokemon: formattedPokemon };
}
