const express = require('express');
const cors = require('cors');
const app = express();

// Usamos el puerto 5002 para Libros
const PUERTO = 5002; 

app.use(express.json());
app.use(cors());

app.use('/api/v1', require('./rutas/libros'));

app.listen(PUERTO, () => {
    console.log(` Microservicio de Libros corriendo en el puerto ${PUERTO}`);
});