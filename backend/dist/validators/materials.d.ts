import { z } from 'zod';
export declare const materialSchema: z.ZodObject<{
    name: z.ZodString;
    unit: z.ZodString;
    min_stock: z.ZodNumber;
    current_stock: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
//# sourceMappingURL=materials.d.ts.map