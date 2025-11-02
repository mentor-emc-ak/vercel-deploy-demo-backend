import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  getAllTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodo
} from '../controller/todo.controller.js'

const router = express.Router();

router.get('/', authMiddleware, getAllTodos);
router.get('/:id', authMiddleware, getTodo);
router.post('/', authMiddleware, createTodo);
router.put('/:id', authMiddleware, updateTodo);
router.delete('/:id', authMiddleware, deleteTodo);
router.patch('/:id/toggle', authMiddleware, toggleTodo);

export default router;
