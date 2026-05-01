function FilterBar({ filter, onFilterChange, sortBy, onSortChange, completedCount, totalCount }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {['Todas', 'Completadas', 'Pendientes'].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onFilterChange(option)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === option ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-500">{completedCount}/{totalCount} completadas</span>
          <label className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
            Ordenar:
            <select value={sortBy} onChange={(event) => onSortChange(event.target.value)} className="bg-transparent text-sm outline-none">
              <option value="fecha">Fecha</option>
              <option value="prioridad">Prioridad</option>
              <option value="nada">Reciente</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
