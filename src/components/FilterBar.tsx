import type { FilterType } from '../types';

interface FilterBarProps {
  filter: FilterType;
  query: string;
  onFilterChange: (filter: FilterType) => void;
  onQueryChange: (query: string) => void;
}

export function FilterBar({
  filter,
  query,
  onFilterChange,
  onQueryChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          Все
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Активные
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Выполненные
        </button>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Поиск..."
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}
