import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(60).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).max(100).optional(),
});
