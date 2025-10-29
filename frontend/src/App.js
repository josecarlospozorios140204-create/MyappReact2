import { useState } from 'react';
import BotonCarrito from './BotonCarrito';
import Inicio from './Inicio';
import Login from './Login';
import AdminPanel from './AdminPanel';
import './App.css';

function App() {
  const [cantidadCarrito, setCantidadCarrito] = useState(0);
  const [usuario, setUsuario] = useState(null);
  const [recargarProductos, setRecargarProductos] = useState(null); // ✅ nueva función

  const manejarAgregar = () => {
    setCantidadCarrito(cantidadCarrito + 1);
  };

  return (
    <div className="App">
      <h1>Tienda de Gorras</h1>
      {!usuario ? (
        <Login onLogin={setUsuario} />
      ) : (
        <>
          <p>Bienvenido {usuario.nombre} ({usuario.rol})</p>
          <BotonCarrito cantidad={cantidadCarrito} />
          <Inicio
            alAgregar={manejarAgregar}
            usuario={usuario}
            onReady={setRecargarProductos} // ✅ recibe la función
          />
          {usuario?.rol === 'admin' && (
            <AdminPanel recargarProductos={recargarProductos} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
