import Todo from '../models/todo.js'

export const getAllTodosService = async (userId) => {
  try {
    return await Todo.find({ userId }).sort({ createdAt: -1 });
  } catch (error) {
    throw error
  }
}

export const getTodoService = async (id, userId) => {
  try {
    return await Todo.findOne({ _id: id, userId });
  } catch (error) {
    throw error
  }
}

export const createTodoService = async (title, description, completed, userId) => {
  try {
    const newTodo = new Todo({
      title,
      description: description || '',
      completed: completed || false,
      userId
    });

    return await newTodo.save();
  } catch (error) {
    throw error
  }
}

export const updateTodoService = async (id, { title, description, completed }, userId) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: id, userId },
      {
        title,
        description,
        completed,
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      throw new Error('Todo not found');
    }

    return updatedTodo;
  } catch (error) {
    throw error;
  }
}

export const deleteTodoService = async (id, userId) => {
  try {
    const deletedTodo = await Todo.findOneAndDelete({ _id: id, userId });

    if (!deletedTodo) {
      throw new Error('Todo not found');
    }

    return { message: 'Todo deleted successfully', todo: deletedTodo };
  } catch (error) {
    throw error;
  }
}

export const toggleTodoService = async (id, userId) => {
  try {
    const todo = await Todo.findOne({ _id: id, userId });

    if (!todo) {
      throw new Error('Todo not found');
    }

    todo.completed = !todo.completed;
    todo.updatedAt = Date.now();
    await todo.save();

    return todo;
  } catch (error) {
    throw error;
  }
}
