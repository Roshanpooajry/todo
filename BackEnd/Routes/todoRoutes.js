const express = require("express");
const { createTodo, getTodos, updateTodo,deleteTodo } = require("../controllers/todoController");

const router = express.Router();

// POST /api/todos → create todo
router.post("/", createTodo);

// GET /api/todos → get all todos
router.get("/", getTodos);
router.put("/:id",updateTodo);
router.delete("/:id",deleteTodo);

module.exports = router;
