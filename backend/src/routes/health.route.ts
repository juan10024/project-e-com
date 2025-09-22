import { Router, Request, Response } from 'express';
import { ZodError } from 'zod';
import { healthCheckSchema } from '../schemas/health.schema';
import logger from '../utils/logger';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  try {
    const responsePayload = {
      status: 'success',
      message: 'API is healthy and running!',
      timestamp: new Date().toISOString(),
    };

    healthCheckSchema.parse(responsePayload);

    logger.info('[HealthCheck]: Endpoint responded with success');

    res.status(200).json(responsePayload);
  } catch (error) {
    if (error instanceof ZodError) {
      logger.error('[HealthCheck] Schema validation failed: %o', error.errors);

      return res.status(500).json({
        status: 'error',
        type: 'SchemaValidationError',
        message: 'Health ckeck response is invalid',
        details: error.errors,
      });
    }

    logger.error('[HealthCheck] Internal server error: %o', error);

    return res.status(500).json({
      status: 'error',
      type: 'InternalServerError',
      message: 'Unexpected error ocurred in health ckeck endpoint',
    });
  }
});

export { router as healthRouter };
