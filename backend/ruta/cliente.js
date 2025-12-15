const express = require('express');
const rutas = express.Router();
const conexion = require('../config/db');
(async () => {
    try {
        const c = await conexion.getConnection();
    } catch (error) {
        console.log('Ocurrió un error');
    }
})();

// GET
rutas.get('/clientes', async (req, res) => {
    try {
        const datos = await conexion.query(
            `SELECT * from clientes;`
        )
        res.status(200).json(datos[0]);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrio un error')
    }
});

// GET por ID
rutas.get('/clientes/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const datos = await conexion.query(
            `SELECT * from clientes where id = ?`, [id]
        );
        res.status(200).json(datos[0][0]);
    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrió un error');
    }
});

// POST - Creación
rutas.post('/clientes', async (req, res) => {
    try {
        const { nombres, apellidos } = req.body;
        // Nota: Aquí copio textualmente tu código "const [{id}]".
        // Dependiendo de tu config de DB, esto podría necesitar ser "const [result]" e insertar result.insertId
        const [{ id }] = await conexion.query(
            `INSERT INTO clientes (nombres, apellidos)
            VALUES (?, ?)`, [nombres, apellidos]
        );
        res.status(200).send({ msg: "Usuario creado exitosamente." });

    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrió un error');
    }
});

// PUT
rutas.put('/clientes/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { nombres, apellidos } = req.body;

        const actualizar = await conexion.query(
            `UPDATE clientes SET nombres = ?, apellidos = ? WHERE id = ?`,
            [nombres, apellidos, id]
        );
        res.status(200).json({ msg: 'Actualización correcta.' });

    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrió un error');
    }
});

// DELETE
rutas.delete('/clientes/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const datos = await conexion.query(
            `DELETE FROM clientes WHERE id = ?`, [id]
        );
        res.status(200).json({ msg: "Usuario eliminado correctamente." });

    } catch (error) {
        console.log(error);
        res.status(500).send('Ocurrió un error');
    }
});

module.exports = rutas;