import { useEffect, useMemo, useState } from 'react';
import {
  getPokemonDetails,
  getPokemonIdFromUrl,
  getPokemonList,
  getPokemonTypes,
} from '../services/pokeApi';

const INITIAL_LIMIT = 151;

export function usePokemonCatalog() {
  const [pokemon, setPokemon] = useState([]);
  const [types, setTypes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadCatalog() {
      try {
        setLoading(true);
        setError('');

        const [list, typeList] = await Promise.all([
          getPokemonList(INITIAL_LIMIT),
          getPokemonTypes(),
        ]);

        const details = await Promise.all(
          list.map((item) => getPokemonDetails(getPokemonIdFromUrl(item.url))),
        );

        if (!isMounted) return;

        setPokemon(
          details.map((item) => ({
            id: item.id,
            name: item.name,
            image:
              item.sprites.other['official-artwork'].front_default ||
              item.sprites.front_default,
            types: item.types.map(({ type }) => type.name),
          })),
        );
        setTypes(typeList.map((type) => type.name));
      } catch {
        if (isMounted) {
          setError('Não foi possível carregar os Pokémon. Tente novamente em instantes.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPokemon = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return pokemon.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(normalizedSearch);
      const matchesType =
        selectedType === 'all' || item.types.includes(selectedType);

      return matchesSearch && matchesType;
    });
  }, [pokemon, searchTerm, selectedType]);

  return {
    error,
    filteredPokemon,
    loading,
    searchTerm,
    selectedType,
    setSearchTerm,
    setSelectedType,
    total: pokemon.length,
    types,
  };
}
