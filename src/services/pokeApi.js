import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 12000,
});

export async function getPokemonList(limit = 151) {
  const { data } = await api.get('/pokemon', {
    params: { limit, offset: 0 },
  });

  return data.results;
}

export async function getPokemonDetails(nameOrId) {
  const { data } = await api.get(`/pokemon/${String(nameOrId).toLowerCase()}`);
  return data;
}

export async function getPokemonTypes() {
  const { data } = await api.get('/type');

  return data.results.filter(
    (type) => !['unknown', 'shadow'].includes(type.name),
  );
}

export function getPokemonIdFromUrl(url) {
  const parts = url.split('/').filter(Boolean);
  return Number(parts.at(-1));
}
