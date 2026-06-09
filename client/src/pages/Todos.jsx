import { useState, useEffect } from 'react';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from '../services/todoService.js';

function Todos() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const filterParam = filter === 'all' ? '' : filter;
      const data = await getTodos(filterParam);
      setTodos(data.todos);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [filter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setSubmitting(true);
    try {
      await createTodo(newTitle.trim());
      setNewTitle('');
      await fetchTodos();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create todo');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      await fetchTodos();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleStartEdit = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleSaveEdit = async (id) => {
    if (!editTitle.trim()) return;

    try {
      await updateTodo(id, { title: editTitle.trim() });
      setEditingId(null);
      setEditTitle('');
      await fetchTodos();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      await fetchTodos();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete todo');
    }
  };

  return (
    <div className="page todos-page">
      <header className="page-header">
        <h1>My Todos</h1>
        <p>Manage your tasks — create, edit, complete, or delete.</p>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="card todo-form-card">
        <form onSubmit={handleCreate} className="todo-form">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="todo-input"
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Todo'}
          </button>
        </form>
      </section>

      <section className="filter-bar">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </section>

      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
          <p>Loading todos...</p>
        </div>
      ) : todos.length === 0 ? (
        <div className="card empty-state">
          <p>No todos found. {filter !== 'all' ? 'Try a different filter.' : 'Add one above!'}</p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo._id} className={`card todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo)}
                  className="todo-checkbox"
                  aria-label={`Mark "${todo.title}" as ${todo.completed ? 'pending' : 'complete'}`}
                />

                {editingId === todo._id ? (
                  <div className="todo-edit-form">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="todo-input"
                      autoFocus
                    />
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleSaveEdit(todo._id)}
                    >
                      Save
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={handleCancelEdit}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <span className="todo-title">{todo.title}</span>
                )}
              </div>

              {editingId !== todo._id && (
                <div className="todo-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleStartEdit(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(todo._id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todos;
