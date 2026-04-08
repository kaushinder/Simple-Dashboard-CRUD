import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../../store/slices/todosSlice";
import Navbar from "../../components/common/Navbar";
import './TodosPage.css';

function TodosPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.todos);

  const [newTodo, setNewTodo] = useState('');
  const [addError, setAddError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const totalCount = items.length;
  const completedCount = items.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;

  const filteredItems = items.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  const handleAdd = () => {
    if (!newTodo.trim()) {
      setAddError('Please enter a task');
      return;
    }
    dispatch(addTodo({ todo: newTodo.trim() }));
    setNewTodo('');
    setAddError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  const handleToggle = (todo) => {
    dispatch(updateTodo({ id: todo.id, todo: todo.todo, completed: !todo.completed }));
  };

  const handleEditStart = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.todo);
  };

  const handleEditSave = (todo) => {
    if (!editText.trim()) return;
    dispatch(updateTodo({ id: todo.id, todo: editText.trim(), completed: todo.completed }));
    setEditingId(null);
  };

  const handleEditKeyDown = (e, todo) => {
    if (e.key === 'Enter') handleEditSave(todo);
    if (e.key === 'Escape') setEditingId(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="page-content">
        <div className="todos-header">
          <div>
            <h1 className="page-title">Todos</h1>
            <p className="page-subtitle">Manage your tasks with full CRUD support</p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-value">{totalCount}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card completed">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-card pending">
            <span className="stat-value">{pendingCount}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>

        <div className="add-todo-row">
          <div className="add-input-wrapper">
            <input
              type="text"
              className={`add-input ${addError ? 'err' : ''}`}
              placeholder="Add a new task and press Enter..."
              value={newTodo}
              onChange={(e) => {
                setNewTodo(e.target.value);
                if (addError) setAddError('');
              }}
              onKeyDown={handleKeyDown}
            />
            {addError && <span className="add-error">{addError}</span>}
          </div>
          <button className="btn-add-todo" onClick={handleAdd}>
            + Add Task
          </button>
        </div>

        <div className="filter-tabs">
          {['all', 'pending', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <div className="loading-state">
            <div className="spinner-large" />
            <p>Loading todos...</p>
          </div>
        ) : (
          <div className="todos-list">
            {filteredItems.length === 0 && (
              <div className="empty-todos">
                <span>📭</span>
                <p>No tasks here. Add one above!</p>
              </div>
            )}
            {filteredItems.map((todo) => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'done' : ''}`}>
                <button
                  className={`todo-check ${todo.completed ? 'checked' : ''}`}
                  onClick={() => handleToggle(todo)}
                  title="Toggle complete"
                >
                  {todo.completed ? '✓' : ''}
                </button>

                <div className="todo-body">
                  {editingId === todo.id ? (
                    <input
                      className="edit-input"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => handleEditKeyDown(e, todo)}
                      autoFocus
                    />
                  ) : (
                    <span className="todo-text">{todo.todo}</span>
                  )}
                  <span className="todo-id">#{todo.id}</span>
                </div>

                <div className="todo-actions">
                  {editingId === todo.id ? (
                    <>
                      <button className="btn-save-edit" onClick={() => handleEditSave(todo)}>
                        Save
                      </button>
                      <button className="btn-cancel-edit" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn-edit-todo" onClick={() => handleEditStart(todo)}>
                        Edit
                      </button>
                      <button className="btn-del-todo" onClick={() => handleDelete(todo.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodosPage;