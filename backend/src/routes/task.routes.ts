import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  toggleTask,
} from '../controllers/task.controller';
import {
  createTaskSchema,
  updateTaskSchema,
  taskQuerySchema,
} from '../validators/task.validator';

const router = Router();

// All task routes are protected
router.use(authenticate);

router.route('/')
  .get(validate(taskQuerySchema, 'query'), getTasks)
  .post(validate(createTaskSchema), createTask);

router.route('/:id')
  .get(getTaskById)
  .patch(validate(updateTaskSchema), updateTask)
  .delete(deleteTask);

router.post('/:id/toggle', toggleTask);

export default router;
