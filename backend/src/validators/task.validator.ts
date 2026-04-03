import Joi from 'joi';

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required().messages({
    'string.min': 'Title cannot be empty',
    'string.max': 'Title must not exceed 200 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().trim().max(2000).optional().allow('').messages({
    'string.max': 'Description must not exceed 2000 characters',
  }),
  status: Joi.string()
    .valid('PENDING', 'IN_PROGRESS', 'COMPLETED')
    .default('PENDING')
    .messages({
      'any.only': 'Status must be one of: PENDING, IN_PROGRESS, COMPLETED',
    }),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').default('MEDIUM').messages({
    'any.only': 'Priority must be one of: LOW, MEDIUM, HIGH',
  }),
  dueDate: Joi.date().iso().optional().allow(null).messages({
    'date.format': 'Due date must be a valid ISO date',
  }),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).optional().messages({
    'string.min': 'Title cannot be empty',
    'string.max': 'Title must not exceed 200 characters',
  }),
  description: Joi.string().trim().max(2000).optional().allow('', null).messages({
    'string.max': 'Description must not exceed 2000 characters',
  }),
  status: Joi.string()
    .valid('PENDING', 'IN_PROGRESS', 'COMPLETED')
    .optional()
    .messages({
      'any.only': 'Status must be one of: PENDING, IN_PROGRESS, COMPLETED',
    }),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').optional().messages({
    'any.only': 'Priority must be one of: LOW, MEDIUM, HIGH',
  }),
  dueDate: Joi.date().iso().optional().allow(null).messages({
    'date.format': 'Due date must be a valid ISO date',
  }),
}).min(1).messages({
  'object.min': 'At least one field must be provided for update',
});

export const taskQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('PENDING', 'IN_PROGRESS', 'COMPLETED').optional(),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').optional(),
  search: Joi.string().trim().max(100).optional().allow(''),
});
