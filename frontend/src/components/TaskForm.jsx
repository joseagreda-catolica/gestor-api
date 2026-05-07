import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [prioridad, setPrioridad] = useState('media');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    setLoading(true);
    try {
      await onAddTask(titulo, descripcion, prioridad);
      setTitulo('');
      setDescripcion('');
      setPrioridad('media');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="¿Qué necesitas hacer?"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          disabled={loading}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group flex-grow">
          <textarea
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            disabled={loading}
            rows="2"
          />
        </div>

        <div className="form-group">
          <select
            value={prioridad}
            onChange={(e) => setPrioridad(e.target.value)}
            disabled={loading}
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Agregando...' : 'Agregar'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
