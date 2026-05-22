import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const extractedErrors = errors.array().map((err: any) => ({
      field: err.path,
      message: err.msg,
    }));

    res.status(400).json({
      success: false,
      statusCode: 400,
      message: 'Validation failed',
      errors: extractedErrors,
    });
    return;
  }

  next();
};
