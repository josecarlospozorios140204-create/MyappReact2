const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json()); // ✅ primero para que req.body funcione

app.use('/api/productos', require('./productos'));
app.use('/api/usuarios', require('./usuarios'));

app.listen(3001, () => {
  console.log('Backend corriendo en puerto 3001');
});
