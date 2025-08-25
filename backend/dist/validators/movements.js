"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.movementSchema = void 0;
const zod_1 = require("zod");
exports.movementSchema = zod_1.z.object({
    material_id: zod_1.z.number().int().positive(),
    work_id: zod_1.z.number().int().positive(),
    movement_type: zod_1.z.enum(['SALIDA', 'DEVOLUCION']),
    quantity: zod_1.z.number().positive(),
    notes: zod_1.z.string().max(255).optional()
});
//# sourceMappingURL=movements.js.map