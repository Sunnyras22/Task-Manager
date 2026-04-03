import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';
import { ApiError } from '../utils/ApiError';
import { PaginationMeta } from '../types';

type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: Date | null;
  userId: string;
}

interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: Priority;
  dueDate?: Date | null;
}

interface TaskListQuery {
  page: number;
  limit: number;
  status?: TaskStatus;
  priority?: Priority;
  search?: string;
}

interface TaskListResult {
  tasks: Task[];
  meta: PaginationMeta;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export class TaskService {
  async createTask(input: CreateTaskInput): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        title: input.title,
        description: input.description,
        status: input.status ?? 'PENDING',
        priority: input.priority ?? 'MEDIUM',
        dueDate: input.dueDate ?? null,
        userId: input.userId,
      },
    });
    return task;
  }

  async getTasks(userId: string, query: TaskListQuery): Promise<TaskListResult> {
    const { page, limit, status, priority, search } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.TaskWhereInput = {
      userId,
      ...(status && { status }),
      ...(priority && { priority }),
      ...(search && {
        title: { contains: search },
      }),
    };

    const [total, tasks] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ createdAt: 'desc' }],
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      tasks,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async getTaskById(taskId: string, userId: string): Promise<Task> {
    const task = await prisma.task.findFirst({
      where: { id: taskId, userId },
    });

    if (!task) {
      throw ApiError.notFound('Task not found');
    }

    return task;
  }

  async updateTask(taskId: string, userId: string, input: UpdateTaskInput): Promise<Task> {
    await this.getTaskById(taskId, userId);

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(input.title !== undefined && { title: input.title }),
        ...(input.description !== undefined && { description: input.description }),
        ...(input.status !== undefined && { status: input.status }),
        ...(input.priority !== undefined && { priority: input.priority }),
        ...(input.dueDate !== undefined && { dueDate: input.dueDate }),
      },
    });

    return updatedTask;
  }

  async deleteTask(taskId: string, userId: string): Promise<void> {
    await this.getTaskById(taskId, userId);
    await prisma.task.delete({ where: { id: taskId } });
  }

  async toggleTaskStatus(taskId: string, userId: string): Promise<Task> {
    const task = await this.getTaskById(taskId, userId);

    const statusCycle: Record<TaskStatus, TaskStatus> = {
      PENDING: 'IN_PROGRESS',
      IN_PROGRESS: 'COMPLETED',
      COMPLETED: 'PENDING',
    };

    const newStatus = statusCycle[task.status as TaskStatus] ?? 'PENDING';

    return prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus },
    });
  }
}
