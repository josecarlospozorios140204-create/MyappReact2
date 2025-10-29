import { useState } from 'react';

function AdminPanel({ recargarProductos }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState('');
  const [categoria, setCategoria] = useState('');
  const [stock, setStock] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarSubmit = async (e) => {
    e.preventDefault();

    if (precio <= 0 || stock < 0) {
      setMensaje('El precio debe ser mayor a 0 y el stock no puede ser negativo.');
      return;
    }

    const res = await fetch('http://localhost:3001/api/productos/agregar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre,
        precio,
        imagen,
        categoria,
        stock,
        descripcion
        
      })
      
    });

    const data = await res.json();
    if (res.ok) {
      setMensaje(data.mensaje);
      setNombre('');
      setPrecio('');
      setImagen('');
      setCategoria('');
      setStock('');
      setDescripcion('');
      if (recargarProductos) recargarProductos();
    } else {
      setMensaje('Error al agregar producto');
    }
  };

  return (
    <div className="admin-panel">
      <h2>Panel de Administración</h2>
      <form onSubmit={manejarSubmit}>
        <input type="text" placeholder="Nombre del producto" value={nombre} onChange={e => setNombre(e.target.value)} required />
        <input type="number" placeholder="Precio" value={precio} onChange={e => setPrecio(e.target.value)} required />
        <input type="text" placeholder="URL de imagen" value={imagen} onChange={e => setImagen(e.target.value)} required />
        <input type="text" placeholder="Categoría" value={categoria} onChange={e => setCategoria(e.target.value)} />
        <input type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
        <textarea placeholder="Descripción" value={descripcion} onChange={e => setDescripcion(e.target.value)} />
        <button type="submit">Agregar producto</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default AdminPanel;

