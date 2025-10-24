import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

/**
 * Storage utility for localStorage with a namespaced key.
 */
const STORAGE_KEY = 'retro_todo_items_v1';

// PUBLIC_INTERFACE
export function loadTodos() {
  /** Load todos array from localStorage (returns [] on first run or errors). */
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// PUBLIC_INTERFACE
export function saveTodos(todos) {
  /** Persist todos array to localStorage safely. */
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // ignore write errors (quota, etc.)
  }
}

/**
 * Header component with retro flair and theme toggle.
 */
// PUBLIC_INTERFACE
function Header({ theme, onToggleTheme }) {
  /** Header with app title and theme toggle button. */
  return (
    <header className="retro-header" role="banner">
      <div className="header-inner">
        <h1 className="title" aria-label="Retro Todo">
          ▓ Retro Todo
        </h1>
        <button
          type="button"
          className="btn theme-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </header>
  );
}

/**
 * Input component to add new todos.
 */
// PUBLIC_INTERFACE
function TodoInput({ onAdd }) {
  /** Input with add button, supports Enter key. */
  const [value, setValue] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd(text);
    setValue('');
  };
  return (
    <form className="todo-input" onSubmit={handleSubmit} role="search">
      <label htmlFor="todo-text" className="sr-only">Add a task</label>
      <input
        id="todo-text"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a task... (Press Enter)"
        aria-label="Todo text"
        autoComplete="off"
      />
      <button type="submit" className="btn add-btn" aria-label="Add task">
        Add
      </button>
    </form>
  );
}

/**
 * Single todo item with checkbox and delete.
 */
// PUBLIC_INTERFACE
function TodoItem({ todo, onToggle, onDelete }) {
  /** Renders a todo with checkbox and delete button. */
  const { id, text, completed } = todo;
  const labelId = `todo-label-${id}`;
  return (
    <li className={`todo-item ${completed ? 'completed' : ''}`}>
      <div className="todo-left">
        <input
          id={`todo-check-${id}`}
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
          aria-labelledby={labelId}
        />
        <label id={labelId} htmlFor={`todo-check-${id}`} className="todo-text">
          {text}
        </label>
      </div>
      <button
        type="button"
        className="icon-btn delete-btn"
        onClick={() => onDelete(id)}
        aria-label={`Delete "${text}"`}
        title="Delete"
      >
        ✖
      </button>
    </li>
  );
}

/**
 * List of todos.
 */
// PUBLIC_INTERFACE
function TodoList({ items, onToggle, onDelete }) {
  /** Renders the list or empty state. */
  if (!items.length) {
    return <p className="empty-state" role="status">No tasks yet. Add your first one!</p>;
  }
  return (
    <ul className="todo-list" role="list">
      {items.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}

// PUBLIC_INTERFACE
function App() {
  /** Main Retro-themed Todo application. */
  const [theme, setTheme] = useState('light');
  const [todos, setTodos] = useState(() => loadTodos());

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Persist todos
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // Derived counts
  const remaining = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const handleToggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const addTodo = (text) => {
    const newTodo = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="App">
      <div className="page-gradient" aria-hidden="true" />
      <main className="container" role="main">
        <Header theme={theme} onToggleTheme={handleToggleTheme} />

        <section className="card" aria-labelledby="todos-title">
          <div className="card-header">
            <h2 id="todos-title" className="subtitle">
              Your Tasks
            </h2>
            <p className="muted">
              {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
            </p>
          </div>

          <TodoInput onAdd={addTodo} />
          <TodoList items={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </section>

        <footer className="footer" role="contentinfo">
          <small>
            Made with the Ocean Professional palette in a retro shell.
          </small>
        </footer>
      </main>
    </div>
  );
}

export default App;
