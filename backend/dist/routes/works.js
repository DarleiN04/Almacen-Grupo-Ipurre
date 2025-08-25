"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const works_1 = require("../validators/works");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM works ORDER BY id DESC');
    res.json(rows);
});
router.get('/:id', async (req, res) => {
    const [rows] = await db_1.pool.query('SELECT * FROM works WHERE id = ?', [req.params.id]);
    const item = Array.isArray(rows) ? rows[0] : null;
    if (!item)
        return res.status(404).json({ message: 'Obra no encontrada' });
    res.json(item);
});
router.post('/', async (req, res) => {
    const parse = works_1.workSchema.safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ errors: parse.error.flatten() });
    const { name, location, status } = parse.data;
    try {
        const [result] = await db_1.pool.query('INSERT INTO works (name, location, status) VALUES (?,?,?)', [name, location ?? null, status ?? 'ACTIVA']);
        // @ts-ignore
        res.status(201).json({ id: result.insertId });
    }
    catch (e) {
        if (e.code === 'ER_DUP_ENTRY')
            return res.status(409).json({ message: 'Nombre de obra ya existe' });
        res.status(500).json({ message: 'Error al crear obra' });
    }
});
router.put('/:id', async (req, res) => {
    const parse = works_1.workSchema.partial().safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ errors: parse.error.flatten() });
    const fields = parse.data;
    const keys = Object.keys(fields);
    if (keys.length === 0)
        return res.status(400).json({ message: 'Nada que actualizar' });
    const sets = keys.map(k => `${k} = ?`).join(', ');
    const values = keys.map(k => fields[k]);
    values.push(req.params.id);
    const [result] = await db_1.pool.query(`UPDATE works SET ${sets} WHERE id = ?`, values);
    // @ts-ignore
    if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Obra no encontrada' });
    res.json({ message: 'Actualizado' });
});
router.delete('/:id', async (req, res) => {
    const id = req.params.id;
    const [movs] = await db_1.pool.query('SELECT 1 FROM movements WHERE work_id = ? LIMIT 1', [id]);
    if (Array.isArray(movs) && movs.length > 0)
        return res.status(409).json({ message: 'No se puede eliminar: obra tiene movimientos' });
    const [result] = await db_1.pool.query('DELETE FROM works WHERE id = ?', [id]);
    // @ts-ignore
    if (result.affectedRows === 0)
        return res.status(404).json({ message: 'Obra no encontrada' });
    res.json({ message: 'Eliminado' });
});
exports.default = router;
//# sourceMappingURL=works.js.map