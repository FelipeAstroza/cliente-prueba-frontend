import React, { useState } from 'react';

function App() {
  // Estado para guardar los datos del usuario que vengan de la API
  const [usuario, setUsuario] = useState(null);
  // Estado para mostrar un texto de "Cargando..." mientras responde la API
  const [cargando, setCargando] = useState(false);
  // Estado por si ocurre algún error en la petición
  const [error, setError] = useState(null);

  // Función que llama a tu API de FastAPI
  const consultarAPI = async () => {
    setCargando(true);
    setError(null);
    try {
      // Apuntamos al puerto 8000 que es donde está corriendo tu Python
      const respuesta = await fetch('https://proyecto-prueba-backend.onrender.com/api/usuario');
      
      if (!respuesta.ok) {
        throw new Error('No se pudo conectar con la API');
      }

      const datos = await respuesta.json();
      setUsuario(datos); // Guardamos el JSON en el estado
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Mi Primer Despliegue - Prueba</h1>
      
      {/* Botón que acciona la búsqueda */}
      <button 
        onClick={consultarAPI} 
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        disabled={cargando}
      >
        {cargando ? 'Buscando en Python...' : 'Llamar API'}
      </button>

      {/* Si hay un error, lo mostramos aquí */}
      {error && <p style={{ color: 'red', marginTop: '20px' }}>Error: {error}</p>}

      {/* Si el usuario existe, pintamos sus datos en pantalla */}
      {usuario && (
        <div style={{ marginTop: '30px', border: '1px solid #ccc', display: 'inline-block', padding: '20px', borderRadius: '5px' }}>
          <h3>Datos desde Supabase:</h3>
          <p><strong>ID:</strong> {usuario.id}</p>
          <p><strong>Nombre:</strong> {usuario.nombre}</p>
          <p><strong>Correo:</strong> {usuario.correo}</p>
        </div>
      )}
    </div>
  );
}

export default App;