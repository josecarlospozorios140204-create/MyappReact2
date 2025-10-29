const express = require('express');
const router = express.Router();
const db = require('./db');

router.post('/agregar', (req, res) => {
  const { nombre, precio, imagen, categoria, stock, descripcion } = req.body;

  db.query(
    'INSERT INTO productos (nombre, precio, imagen, categoria, stock, descripcion) VALUES (?, ?, ?, ?, ?, ?)',
    [nombre, precio, imagen, categoria, stock, descripcion],
    (error, resultado) => {
      if (error) {
        console.error('Error al insertar producto:', error);
        return res.status(500).json({ error: 'Error al guardar en la base de datos' });
      }
      res.json({ mensaje: 'Producto agregado correctamente', id: resultado.insertId });
    }
  );
});

router.post('/agregar', (req, res) => {
  const { nombre, precio, imagen } = req.body;

  db.query(
    'INSERT INTO productos (nombre, precio, imagen) VALUES (?, ?, ?)',
    [nombre, precio, imagen],
    (error, resultado) => {
      if (error) return res.status(500).json({ error });
      res.json({ mensaje: 'Producto agregado correctamente', id: resultado.insertId });
    }
  );
});


module.exports = router;
