import { z } from 'zod';

export const movementSchema = z.object({
  material_id: z.number().int().positive(),
  work_id: z.number().int().positive(),
  movement_type: z.enum(["SALIDA", "DEVOLUCION"]),
  quantity: z.number().positive(),
  notes: z.string().max(255).optional()
  
});
