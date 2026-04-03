import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

const taskService = new TaskService();

export const createTask = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { title, description, status, priority, dueDate } = req.body;

  const task = await taskService.createTask({
    title,
    description,
    status,
    priority,
    dueDate: dueDate ? new Date(dueDate) : undefined,
    userId,
  });

  return ApiResponse.created(res, 'Task created successfully', task);
});

export const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { page, limit, status, priority, search } = req.query as {
    page: string;
    limit: string;
    status?: TaskStatus;
    priority?: Priority;
    search?: string;
  };

  const result = await taskService.getTasks(userId, {
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10,
    status,
    priority,
    search,
  });

  return ApiResponse.ok(res, 'Tasks fetched successfully', result.tasks, result.meta);
});

export const getTaskById = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { id } = req.params;
  const task = await taskService.getTaskById(id, userId);
  return ApiResponse.ok(res, 'Task fetched successfully', task);
});

export const updateTask = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { id } = req.params;
  const { title, description, status, priority, dueDate } = req.body;

  const task = await taskService.updateTask(id, userId, {
    title,
    description,
    status,
    priority,
    dueDate: dueDate !== undefined ? (dueDate ? new Date(dueDate) : null) : undefined,
  });

  return ApiResponse.ok(res, 'Task updated successfully', task);
});

export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { id } = req.params;
  await taskService.deleteTask(id, userId);
  return ApiResponse.ok(res, 'Task deleted successfully', null);
});

export const toggleTask = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { id } = req.params;
  const task = await taskService.toggleTaskStatus(id, userId);
  return ApiResponse.ok(res, 'Task status toggled successfully', task);
});
