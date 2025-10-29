const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // cambia si tienes contraseña
  database: 'gorras_db'
});

conexion.connect(error => {
  if (error) {
    console.error('Error de conexión:', error);
  } else {
    console.log('Conectado a MySQL');
  }
});

module.exports = conexion;