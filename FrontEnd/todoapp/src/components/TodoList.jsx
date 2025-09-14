import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function TodoList({ todos = [], onEdit, onDelete, onToggle }) {
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditId(todo._id || todo.id);
    setEditText(todo.title || "");
  };

  const applyEdit = (id) => {
    if (!editText.trim()) {
      alert("Todo text cannot be empty");
      return;
    }
    onEdit(id, editText.trim());
    setEditId(null);
    setEditText("");
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li className="todo-row" key={todo._id || todo.id}>
          <label className="checkbox-wrapper">
            <input
              type="checkbox"
              checked={!!todo.completed}
              onChange={() => onToggle(todo._id || todo.id, todo.completed)} 
            />
            <span className="custom-check" />
          </label>

          {editId === (todo._id || todo.id) ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => applyEdit(todo._id || todo.id)}>Save</button>
            </>
          ) : (
            <>
              <span className={`todo-text ${todo.completed ? "done" : ""}`}>
                {todo.title}
              </span>

              <button
                className="icon-btn edit"
                onClick={() => startEdit(todo)}
              >
                <FaEdit />
              </button>

              <button
                className="icon-btn delete"
                onClick={() => onDelete(todo._id || todo.id)}
              >
                <FaTrash />
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
