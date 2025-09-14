import React, { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

const API_URL = "http://localhost:5000/api/todos"; 

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get(API_URL);
     
        setTodos(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching todos:", err);
      }
    };
    fetchTodos();
  }, []);

  const handleAdd = async (text) => {
    try {
      const res = await axios.post(API_URL, { title: text, completed: false });
      setTodos((p) => [...p, res.data]);
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  const handleEdit = async (id, newText) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, { title: newText });
      setTodos((p) => p.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Error editing todo:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos((p) => p.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  const handleToggle = async (id) => {
  setTodos((prev) =>
    prev.map((t) =>
      (t._id || t.id) === id ? { ...t, completed: !t.completed } : t
    )
  );

  try {
    await axios.put(`${API_URL}/${id}`, { completed: true });
  } catch (err) {
    console.error("Error toggling todo:", err);
  }
};


  return (
    <div className="app-container">
      <div className="todo-box">
        <h1 className="app-title">TODO APP</h1>
        <TodoForm onAdd={handleAdd} />
        <TodoList
          todos={todos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      </div>
    </div>
  );
}
