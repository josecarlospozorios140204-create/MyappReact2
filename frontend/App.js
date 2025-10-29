import { useState } from 'react';
import BotonCarrito from './BotonCarrito';
import Inicio from './Inicio';
import './App.css';

function App() {
  const [cantidadCarrito, setCantidadCarrito] = useState(0);

  const manejarAgregar = () => {
    setCantidadCarrito(cantidadCarrito + 1);
  };

  return (
    <div className="App">
      <h1>Tienda de Gorras</h1>
      <BotonCarrito cantidad={cantidadCarrito} />
      <Inicio alAgregar={manejarAgregar} />
    </div>
  );
}

export default App;
