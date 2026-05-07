import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.titulo);
  const [editDescription, setEditDescription] = useState(task.descripcion);
  const [editPriority, setEditPriority] = useState(task.prioridad);

  const handleSave = async () => {
    try {
      await onUpdate(task.id, editTitle, editDescription, editPriority);
      setIsEditing(false);
    } catch (error) {
      console.error('Error al actualizar:', error);
    }
  };

  const priorityColors = {
    baja: '#4CAF50',
    media: '#FF9800',
    alta: '#F44336',
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isEditing) {
    return (
      <li className="task-item editing">
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-input"
            rows="2"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className="edit-select"
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
          <div className="edit-actions">
            <button onClick={handleSave} className="btn btn-primary">
              Guardar
            </button>
            <button onClick={() => setIsEditing(false)} className="btn btn-secondary">
              Cancelar
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className={`task-item ${task.completada ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completada}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <div className="task-info">
          <h3 className="task-title">{task.titulo}</h3>
          {task.descripcion && <p className="task-description">{task.descripcion}</p>}
          <div className="task-meta">
            <span
              className="priority-badge"
              style={{ backgroundColor: priorityColors[task.prioridad] }}
            >
              {task.prioridad.charAt(0).toUpperCase() + task.prioridad.slice(1)}
            </span>
            <span className="task-date">{formatDate(task.created_at)}</span>
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="btn btn-edit"
          title="Editar tarea"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="btn btn-delete"
          title="Eliminar tarea"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
