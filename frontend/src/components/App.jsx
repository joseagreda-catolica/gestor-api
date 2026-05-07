import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskForm from './TaskForm';
import FilterBar from './FilterBar';
import TaskList from './TaskList';

function App() {
  const { tasks, loading, error, addTask, updateTask, toggleTask, deleteTask } = useTasks();
  const [filterStatus, setFilterStatus] = useState('todas');
  const [filterPriority, setFilterPriority] = useState('todas');

  const filteredTasks = tasks.filter((task) => {
    const matchStatus =
      filterStatus === 'todas' ||
      (filterStatus === 'pendientes' && !task.completada) ||
      (filterStatus === 'completadas' && task.completada);

    const matchPriority = filterPriority === 'todas' || task.prioridad === filterPriority;

    return matchStatus && matchPriority;
  });

  return (
    <div className="container">
      <header className="header">
        <h1>📋 Gestor de Tareas</h1>
        <p>Organiza tu día de manera eficiente</p>
      </header>

      <main className="main">
        <TaskForm onAddTask={addTask} />

        {error && <div className="error-message">⚠️ {error}</div>}

        <FilterBar
          filterStatus={filterStatus}
          filterPriority={filterPriority}
          onStatusChange={setFilterStatus}
          onPriorityChange={setFilterPriority}
        />

        {loading ? (
          <div className="loading">Cargando tareas...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {tasks.length === 0
                ? '¡No hay tareas aún! Crea una para empezar.'
                : 'No hay tareas que coincidan con los filtros.'}
            </p>
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        )}

        <footer className="footer">
          <small>
            {tasks.length > 0 && (
              <>
                Total: {tasks.length} | Completadas: {tasks.filter((t) => t.completada).length}
              </>
            )}
          </small>
        </footer>
      </main>
    </div>
  );
}

export default App;
