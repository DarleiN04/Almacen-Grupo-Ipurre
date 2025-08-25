import { z } from 'zod';
export declare const workSchema: z.ZodObject<{
    name: z.ZodString;
    location: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        ACTIVA: "ACTIVA";
        PAUSADA: "PAUSADA";
        CERRADA: "CERRADA";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=works.d.ts.map