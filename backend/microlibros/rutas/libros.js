const express = require('express');
const rutas = express.Router();
const conexion = require('../config/db');

// GET
rutas.get('/libros', async (req, res) => {
    try {
        const { rows } = await conexion.query('SELECT * FROM libros');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al obtener libros');
    }
});

// POST
rutas.post('/libros', async (req, res) => {
    const { titulo, autor, precio } = req.body;
    try {
        const { rows } = await conexion.query(
            'INSERT INTO libros (titulo, autor, precio) VALUES ($1, $2, $3) RETURNING id',
            [titulo, autor, precio]
        );
        res.json({ id: rows[0].id, msg: 'Libro agregado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al guardar el libro');
    }
});

// PUT
rutas.put('/libros/:id', async (req, res) => {
    const { titulo, autor, precio } = req.body;
    try {
        await conexion.query(
            'UPDATE libros SET titulo = $1, autor = $2, precio = $3 WHERE id = $4',
            [titulo, autor, precio, req.params.id]
        );
        res.json({ msg: 'Libro actualizado' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al actualizar');
    }
});

// DELETE
rutas.delete('/libros/:id', async (req, res) => {
    try {
        await conexion.query('DELETE FROM libros WHERE id = $1', [req.params.id]);
        res.json({ msg: "Libro eliminado" });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al eliminar');
    }
});

module.exports = rutas;