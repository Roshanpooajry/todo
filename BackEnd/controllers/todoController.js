const Todo = require('../Models/todo');


exports.createTodo = async (req, res) => {
  try {
    const todo = new Todo(req.body);   // use req.body to read JSON
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all todos (GET)
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();   // fetch all todos
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
  
  exports.updateTodo = async (req, res) => {
    try{
      const todo = await Todo.findByIdAndUpdate(req.params.id,
        req.body, {new:true});
        if(!todo){
          return res.status(404).json({error:'Todo not found'});
        }
        res.json(todo);
    }catch (err){
      res.status(400).json({error:err.message});
    }
  }
   exports.updateTodo = async (req, res) => {
    try{
      const todo = await Todo.findByIdAndUpdate(req.params.id,
        req.body, {new:true});
        if(!todo){
          return res.status(404).json({error:'Todo not found'});
        }
        res.json(todo);
    }catch (err){
      res.status(400).json({error:err.message});
    }
  }
// DELETE /api/todos/:id
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json({ message: "Todo deleted successfully", todo });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
