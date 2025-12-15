const { Pool } = require('pg');

const conexion = new Pool({
    user: 'postgres',       // Usuario por defecto de pgAdmin
    host: 'localhost',
    database: 'webfaci',    // Recuerda crear esta BD en pgAdmin
    password: '12345', // <--- Pon aquí la clave que usas en pgAdmin
    port: 5432,             // Puerto estándar de PostgreSQL
});

module.exports = conexion;