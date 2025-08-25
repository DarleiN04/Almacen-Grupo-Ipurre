import { z } from 'zod';
export declare const movementSchema: z.ZodObject<{
    material_id: z.ZodNumber;
    work_id: z.ZodNumber;
    movement_type: z.ZodEnum<{
        SALIDA: "SALIDA";
        DEVOLUCION: "DEVOLUCION";
    }>;
    quantity: z.ZodNumber;
    notes: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=movements.d.ts.map