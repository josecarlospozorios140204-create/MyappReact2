const express = require('express');
const router = express.Router();
const db = require('./db');

router.post('/login', (req, res) => {
  const { correo, clave } = req.body;

  db.query(
    'SELECT * FROM usuarios WHERE correo = ? AND clave = ?',
    [correo, clave],
    (error, resultados) => {
      if (error) return res.status(500).json({ error });
      if (resultados.length === 0) return res.status(401).json({ error: 'Credenciales inválidas' });

      const usuario = resultados[0];
      res.json({ id: usuario.id, nombre: usuario.nombre, rol: usuario.rol });
    }
  );
});

module.exports = router;
