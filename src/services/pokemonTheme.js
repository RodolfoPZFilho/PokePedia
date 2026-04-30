const TYPE_THEMES = {
  normal: { main: '#9ca3af', glow: '#d1d5db', shadow: '#111827' },
  fire: { main: '#ff5a2c', glow: '#ffb020', shadow: '#2a0f08' },
  water: { main: '#38bdf8', glow: '#2563eb', shadow: '#061528' },
  electric: { main: '#ffcb05', glow: '#f97316', shadow: '#241a00' },
  grass: { main: '#4ade80', glow: '#16a34a', shadow: '#04180c' },
  ice: { main: '#67e8f9', glow: '#38bdf8', shadow: '#061c24' },
  fighting: { main: '#ef4444', glow: '#fb923c', shadow: '#230909' },
  poison: { main: '#c084fc', glow: '#a855f7', shadow: '#190824' },
  ground: { main: '#d97706', glow: '#fbbf24', shadow: '#201204' },
  flying: { main: '#93c5fd', glow: '#6366f1', shadow: '#0a1028' },
  psychic: { main: '#f472b6', glow: '#e879f9', shadow: '#26091e' },
  bug: { main: '#a3e635', glow: '#65a30d', shadow: '#111a05' },
  rock: { main: '#a8a29e', glow: '#d6d3d1', shadow: '#171412' },
  ghost: { main: '#8b5cf6', glow: '#c084fc', shadow: '#12051f' },
  dragon: { main: '#60a5fa', glow: '#7c3aed', shadow: '#080f25' },
  dark: { main: '#64748b', glow: '#111827', shadow: '#050608' },
  steel: { main: '#94a3b8', glow: '#38bdf8', shadow: '#0b1118' },
  fairy: { main: '#f9a8d4', glow: '#ec4899', shadow: '#250817' },
};

const FALLBACK_THEME = {
  main: '#ffcb05',
  glow: '#2a75bb',
  shadow: '#080b16',
};

export function getThemeByTypes(types = []) {
  const primary = TYPE_THEMES[types[0]] || FALLBACK_THEME;
  const secondary = TYPE_THEMES[types[1]] || primary;

  return {
    main: primary.main,
    glow: primary.glow,
    secondary: secondary.main,
    shadow: primary.shadow,
  };
}
