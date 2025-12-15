//Config de la base de datos

const mysql = require('mysql2/promise');
const HOST = "grupofmo.com";
const USUARIO = "webfci";
const CLAVE = "Cl4v3.2025";
const DB ="webfci";

const conexion = mysql.createPool ({
    host: HOST,
    user: USUARIO,
    password: CLAVE,
    database: DB
});

module.exports=conexion