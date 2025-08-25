import { z } from 'zod';

export const workSchema = z.object({
  name: z.string().min(2).max(120),
  location: z.string().max(150).optional(),
  status: z.enum(['ACTIVA', 'PAUSADA', 'CERRADA']).optional()
});
