import { z } from 'zod';

export const materialSchema = z.object({
  name: z.string().min(2).max(100),
  unit: z.string().min(1).max(20),
  min_stock: z.number().nonnegative(),
  current_stock: z.number().nonnegative().optional() // solo en creación si quieres cargar stock inicial
});
