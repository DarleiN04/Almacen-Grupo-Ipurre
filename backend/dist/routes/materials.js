"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const materials_1 = require("../validators/materials");
const router = (0, express_1.Router)();
// Listar
router.get('/', async (_req, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM materials ORDER BY id DESC');
    res.json(rows);
});
// Detalle
router.get('/:id', async (req, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM materials WHERE id = ?', [req.params.id]);
    const item = Array.isArray(rows) ? rows[0] : null;
    if (!item)
        return res.status(404).json({ message: 'Material no encontrado' });
    res.json(item);
});
// Crear
router.post('/', async (req, res) => {
    const parse = materials_1.materialSchema.safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ errors: parse.error.flatten() });
    const { name, unit, min_stock, current_stock } = parse.data;
    try {
        const [result] = await db_1.pool.query('INSERT INTO materials (name, unit, min_stock, current_stock) VALUES (?,?,?,?)', [name, unit, min_stock, current_stock ?? 0]);
        // @ts-ignore
        res.status(201).json({ id: result.insertId });
    }
    catch (e) {
        if (e.code === 'ER_DUP_ENTRY')
            return res.status(409).json({ message: 'Nombre de material ya existe' });
        res.status(500).json({ message: 'Error al crear material' });
    }
});
// Actualizar
router.put('/:id', async (req, res) => {
    const parse = materials_1.materialSchema.partial().safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ errors: parse.error.flatten() });
    const fields = parse.data;
    const keys = Object.keys(fields);
    if (keys.length === 0)
        return res.status(400).json({ message: 'Nada que actualizar' });
    const sets = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => fields[k]);
    values.push(req.params.id);
    try {
        const [result] = await db_1.pool.query(`UPDATE materials SET ${sets} WHERE id = ?`, values);
        // @ts-ignore
        if (result.affectedRows === 0)
            return res.status(404).json({ message: 'Material no encontrado' });
        res.json({ message: 'Actualizado' });
    }
    catch (e) {
        if (e.code === 'ER_DUP_ENTRY')
            return res.status(409).json({ message: 'Nombre de material ya existe' });
        res.status(500).json({ message: 'Error al actualizar material' });
    }
});
// Eliminar (solo si no tiene movimientos)
router.delete('/:id', async (req, res) => {
    const id = req.params.id;
    const [movs] = await db_1.pool.query('SELECT 1 FROM movements WHERE material_id = ? LIMIT 1', [id]);
    if (Array.isArray(movs) && movs.length > 0)
        return res.status(409).json({ message: 'No se puede eliminar: material usado en movimientos' });
    const [result] = await db_1.pool.query('DELETE FROM materials WHERE id = ?', [id]);
    // @ts-ignore
    if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Material no encontrado' });
    res.json({ message: 'Eliminado' });
});
exports.default = router;
//# sourceMappingURL=materials.js.map