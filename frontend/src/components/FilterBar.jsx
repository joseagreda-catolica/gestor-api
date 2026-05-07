function FilterBar({ filterStatus, filterPriority, onStatusChange, onPriorityChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Estado:</label>
        <div className="button-group">
          {['todas', 'pendientes', 'completadas'].map((status) => (
            <button
              key={status}
              className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
              onClick={() => onStatusChange(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Prioridad:</label>
        <select
          value={filterPriority}
          onChange={(e) => onPriorityChange(e.target.value)}
          className="filter-select"
        >
          <option value="todas">Todas</option>
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
