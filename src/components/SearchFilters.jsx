export default function SearchFilters({
  searchTerm,
  selectedType,
  types,
  onSearchChange,
  onTypeChange,
}) {
  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()}>
      <label>
        <span>Buscar por nome</span>
        <input
          type="search"
          placeholder="Ex: pikachu"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label>
        <span>Filtrar por tipo</span>
        <select
          value={selectedType}
          onChange={(event) => onTypeChange(event.target.value)}
        >
          <option value="all">Todos os tipos</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
    </form>
  );
}
