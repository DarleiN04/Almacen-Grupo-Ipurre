"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const movements_1 = require("../validators/movements");
const router = (0, express_1.Router)();
// Listar con filtros opcionales
router.get('/', async (req, res) => {
    const { type, work_id, material_id, from, to } = req.query;
    const where = [];
    const params = [];
    if (type) {
        where.push('m.movement_type = ?');
        params.push(type);
    }
    if (work_id) {
        where.push('m.work_id = ?');
        params.push(work_id);
    }
    if (material_id) {
        where.push('m.material_id = ?');
        params.push(material_id);
    }
    if (from) {
        where.push('m.moved_at >= ?');
        params.push(from);
    }
    if (to) {
        where.push('m.moved_at <= ?');
        params.push(to);
    }
    const sql = `
    SELECT m.*, mat.name AS material_name, mat.unit, w.name AS work_name
    FROM movements m
    JOIN materials mat ON mat.id = m.material_id
    JOIN works w ON w.id = m.work_id
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY m.id DESC
  `;
    const [rows] = await db_1.pool.query(sql, params);
    res.json(rows);
});
// Crear movimiento (inmutable)
router.post('/', async (req, res) => {
    const parse = movements_1.movementSchema.safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ errors: parse.error.flatten() });
    const { material_id, work_id, movement_type, quantity, notes } = parse.data;
    try {
        const [result] = await db_1.pool.query('INSERT INTO movements (material_id, work_id, movement_type, quantity, notes) VALUES (?,?,?,?,?)', [material_id, work_id, movement_type, quantity, notes ?? null]);
        // @ts-ignore
        res.status(201).json({ id: result.insertId });
    }
    catch (e) {
        // Errores de trigger/stock o FK
        const msg = e?.sqlMessage || e?.message || 'Error al crear movimiento';
        res.status(400).json({ message: msg });
    }
});
// Eliminar movimiento (revierte stock por trigger)
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db_1.pool.query('DELETE FROM movements WHERE id = ?', [req.params.id]);
        // @ts-ignore
        if (result.affectedRows === 0)
            return res.status(404).json({ message: 'Movimiento no encontrado' });
        res.json({ message: 'Eliminado' });
    }
    catch (e) {
        const msg = e?.sqlMessage || e?.message || 'Error al eliminar movimiento';
        res.status(400).json({ message: msg });
    }
});
// Stock general
router.get('/reports/stock', async (_req, res) => {
    const [rows] = await db_1.pool.query(`
    SELECT id, name, unit, min_stock, current_stock,
      CASE WHEN current_stock < min_stock THEN 1 ELSE 0 END AS is_below_min
    FROM materials
    ORDER BY name
  `);
    res.json(rows);
});
// Balance de materiales por obra (SALIDA - DEVOLUCION)
router.get('/reports/work/:workId/balance', async (req, res) => {
    const [rows] = await db_1.pool.query(`
    SELECT
      m.material_id,
      mat.name AS material_name,
      mat.unit,
      SUM(CASE WHEN m.movement_type = 'SALIDA' THEN m.quantity ELSE 0 END) -
      SUM(CASE WHEN m.movement_type = 'DEVOLUCION' THEN m.quantity ELSE 0 END) AS net_quantity
    FROM movements m
    JOIN materials mat ON mat.id = m.material_id
    WHERE m.work_id = ?
    GROUP BY m.material_id, mat.name, mat.unit
    HAVING net_quantity <> 0
    ORDER BY mat.name
    `, [req.params.workId]);
    res.json(rows);
});
exports.default = router;
//# sourceMappingURL=movements.js.map