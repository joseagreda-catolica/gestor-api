import express from 'express';
import { getDB, saveDatabase } from './database.js';

export const router = express.Router();

function getTasks() {
  const db = getDB();
  const result = db.exec('SELECT * FROM tasks ORDER BY created_at DESC');
  if (result.length === 0) return [];

  const columns = result[0].columns;
  return result[0].values.map(row => {
    const task = {};
    columns.forEach((col, idx) => {
      task[col] = row[idx];
    });
    return task;
  });
}

function getTaskById(id) {
  const db = getDB();
  const result = db.exec('SELECT * FROM tasks WHERE id = ?', [parseInt(id)]);
  if (result.length === 0) return null;

  const columns = result[0].columns;
  const row = result[0].values[0];
  const task = {};
  columns.forEach((col, idx) => {
    task[col] = row[idx];
  });
  return task;
}

// GET /api/tasks - Obtener todas las tareas
router.get('/tasks', (req, res) => {
  try {
    const tasks = getTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// POST /api/tasks - Crear nueva tarea
router.post('/tasks', (req, res) => {
  try {
    const { titulo, descripcion, prioridad } = req.body;

    if (!titulo || titulo.trim() === '') {
      return res.status(400).json({ error: 'El título es requerido' });
    }

    const db = getDB();
    db.run(
      'INSERT INTO tasks (titulo, descripcion, prioridad) VALUES (?, ?, ?)',
      [titulo, descripcion || '', prioridad || 'media']
    );
    saveDatabase();

    const tasks = getTasks();
    const newTask = tasks[0];
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

// PUT /api/tasks/:id - Actualizar tarea
router.put('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, prioridad } = req.body;

    const db = getDB();
    db.run(
      'UPDATE tasks SET titulo = ?, descripcion = ?, prioridad = ? WHERE id = ?',
      [titulo, descripcion || '', prioridad || 'media', parseInt(id)]
    );
    saveDatabase();

    const task = getTaskById(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// PUT /api/tasks/:id/toggle - Cambiar estado de completada
router.put('/tasks/:id/toggle', (req, res) => {
  try {
    const { id } = req.params;

    const task = getTaskById(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const db = getDB();
    db.run(
      'UPDATE tasks SET completada = ? WHERE id = ?',
      [task.completada ? 0 : 1, parseInt(id)]
    );
    saveDatabase();

    const updatedTask = getTaskById(id);
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Error al cambiar estado de tarea' });
  }
});

// DELETE /api/tasks/:id - Eliminar tarea
router.delete('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;

    const task = getTaskById(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const db = getDB();
    db.run('DELETE FROM tasks WHERE id = ?', [parseInt(id)]);
    saveDatabase();

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});
