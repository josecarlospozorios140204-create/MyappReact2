import { useEffect, useState } from 'react';
import TarjetaProducto from './TarjetaProducto';

function Inicio({ alAgregar, usuario }) {
  const [productos, setProductos] = useState([]);

  const cargarProductos = () => {
    fetch('http://localhost:3001/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error al cargar productos:', err));
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  return (
    <div className="inicio">
      <h2>Catálogo de Gorras</h2>
      <div className="grid-productos">
        {productos.map(producto => (
          <TarjetaProducto
            key={producto.id}
            producto={producto}
            alAgregar={alAgregar}
          />
        ))}
      </div>

      {usuario?.rol === 'admin' && (
        <p style={{ marginTop: '1rem', fontStyle: 'italic' }}>
          Puedes agregar productos desde el panel de administración.
        </p>
      )}
    </div>
  );
}

export default Inicio;
