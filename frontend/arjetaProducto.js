function TarjetaProducto({ producto, alAgregar }) {
  return (
    <div className="tarjeta-producto">
      <img src={producto.imagen} alt={producto.nombre} width="150" />
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>
      <button onClick={() => alAgregar(producto)}>Agregar al carrito</button>
    </div>
  );
}

export default TarjetaProducto;
