"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.materialSchema = void 0;
const zod_1 = require("zod");
exports.materialSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100),
    unit: zod_1.z.string().min(1).max(20),
    min_stock: zod_1.z.number().nonnegative(),
    current_stock: zod_1.z.number().nonnegative().optional() // solo en creación si quieres cargar stock inicial
});
//# sourceMappingURL=materials.js.map