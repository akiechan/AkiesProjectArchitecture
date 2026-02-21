'use client';

import { useState, useEffect } from 'react';

interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export default function TodoList({ project }: { project: string }) {
  const storageKey = `todos-${project}`;
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try { setTodos(JSON.parse(saved)); } catch {}
    }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(storageKey, JSON.stringify(todos));
    }
  }, [todos, loaded, storageKey]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now().toString(), text, done: false }]);
    setInput('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const removeTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  if (!loaded) return null;

  return (
    <div className="section">
      <h2>To Do</h2>
      <div className="todo-input-row">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        />
        <button className="todo-add-btn" onClick={addTodo}>Add</button>
      </div>
      {todos.length > 0 && (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item${todo.done ? ' done' : ''}`}>
              <label className="todo-checkbox-label">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className="todo-text">{todo.text}</span>
              </label>
              <button className="todo-remove" onClick={() => removeTodo(todo.id)} title="Remove">×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
