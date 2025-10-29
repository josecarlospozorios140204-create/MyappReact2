import { useState } from 'react';

function Login({ onLogin }) {
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const manejarSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:3001/api/usuarios/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, clave })
    });

    const data = await res.json();
    if (res.ok) {
      onLogin(data); // guarda el usuario en App
    } else {
      setError(data.error || 'Error de login');
    }
  };

  return (
    <form onSubmit={manejarSubmit}>
      <h2>Iniciar sesión</h2>
      <input type="email" placeholder="Correo" value={correo} onChange={e => setCorreo(e.target.value)} />
      <input type="password" placeholder="Clave" value={clave} onChange={e => setClave(e.target.value)} />
      <button type="submit">Entrar</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default Login;
