// This file defines the Zod schema for our health check response.
// Zod is a TypeScript-first schema declaration and validation library.
// Using schemas helps ensure data consistency throughout our application.
import { z } from 'zod';

// Define the schema for the health check API response.
export const healthCheckSchema = z.object({
  // `status` must be a string, and we expect it to be exactly 'success'.
  status: z.string().refine((val) => val === 'success', {
    message: "Status must be 'success'",
  }),
  // `message` must be a string.
  message: z.string(),
  // `timestamp` must be a string that conforms to the ISO 8601 date format (e.g., '2024-01-01T12:00:00.000Z').
  timestamp: z.string().datetime(),
});

// We can also infer a TypeScript type directly from the schema.
// This is incredibly powerful because it means we only have to define our data shape once.
// Any changes to the Zod schema will automatically be reflected in the TypeScript type.
export type HealthCheckResponse = z.infer<typeof healthCheckSchema>;
