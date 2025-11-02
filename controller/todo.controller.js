import {
  getAllTodosService,
  getTodoService,
  createTodoService,
  updateTodoService,
  deleteTodoService,
  toggleTodoService
} from '../services/todo.service.js'

export const getAllTodos = async (req, res) => {
  try {
    const todos = await getAllTodosService(req.userId);
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching todos', error: error.message });
  }
}

export const getTodo = async (req, res) => {
  try {
    const todo = await getTodoService(req.params.id, req.userId);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching todo', error: error.message });
  }
}

export const createTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    const savedTodo = await createTodoService(title, description, completed, req.userId);
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(400).json({ message: 'Error creating todo', error: error.message });
  }
}

export const updateTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    
    const updatedTodo = await updateTodoService(
      req.params.id,
      {
        title,
        description,
        completed,
        updatedAt: Date.now()
      },
      req.userId
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(400).json({ message: 'Error updating todo', error: error.message });
  }
}

export const deleteTodo = async (req, res) => {
  try {
    const deletedTodo = await deleteTodoService(req.params.id, req.userId);
    
    if (!deletedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted successfully', todo: deletedTodo });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting todo', error: error.message });
  }
}

export const toggleTodo = async (req, res) => {
  try {
    const todo = await toggleTodoService(req.params.id, req.userId);
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Error toggling todo', error: error.message });
  }
}
