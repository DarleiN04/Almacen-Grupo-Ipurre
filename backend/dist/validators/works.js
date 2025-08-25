"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workSchema = void 0;
const zod_1 = require("zod");
exports.workSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    location: zod_1.z.string().max(150).optional(),
    status: zod_1.z.enum(['ACTIVA', 'PAUSADA', 'CERRADA']).optional()
});
//# sourceMappingURL=works.js.map