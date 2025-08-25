"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const materials_1 = __importDefault(require("./routes/materials"));
const works_1 = __importDefault(require("./routes/works"));
const movements_1 = __importDefault(require("./routes/movements"));
const db_1 = require("./db");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: ['http://localhost:5173'], credentials: false }));
app.use(express_1.default.json());
// Health check (y prueba de DB)
app.get('/api/health', async (_req, res) => {
    try {
        await db_1.pool.query('SELECT 1');
        res.json({ ok: true });
    }
    catch {
        res.status(500).json({ ok: false });
    }
});
app.use('/api/materials', materials_1.default);
app.use('/api/works', works_1.default);
app.use('/api/movements', movements_1.default);
const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
    console.log(`API escuchando en http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map