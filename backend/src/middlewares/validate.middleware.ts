import { Request, Response, NextFunction } from 'express';
import { ObjectSchema, Schema } from 'joi';
import { ApiError } from '../utils/ApiError';

type ValidateTarget = 'body' | 'query' | 'params';

export const validate = (schema: ObjectSchema | Schema, target: ValidateTarget = 'body') => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req[target], {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      const errors: Record<string, string> = {};
      error.details.forEach((detail) => {
        const key = detail.path.join('.');
        errors[key] = detail.message;
      });
      return next(ApiError.unprocessableEntity('Validation failed', errors));
    }

    // Replace the target with the validated (and converted) value
    req[target] = value;
    next();
  };
};
