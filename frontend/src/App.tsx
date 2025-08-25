import { Link, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './animations.css';

export default function App() {
  const location = useLocation();
  const [pageKey, setPageKey] = useState(location.pathname);

  useEffect(() => {
    setPageKey(location.pathname);
  }, [location]);

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex text-white relative">
      {/* Fondo global */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29uc3RydWNjaSVDMyVCM24lMjBjaXZpbHxlbnwwfHwwfHx8MA%3D%3D')",
        }}
      ></div>

      {/* Overlay */}
      <div className={`absolute inset-0 bg-black/50 ${!isHome ? 'backdrop-blur-sm' : ''}`}></div>

      {/* Sidebar */}
      <nav className="fixed top-0 left-0 w-56 h-full bg-blue-900/80 backdrop-blur-md shadow-lg flex flex-col gap-2 p-6 z-20">
        <Link to="/" className="px-3 py-2 rounded-md hover:bg-blue-700/70 transition">Inicio</Link>
        <Link to="/materials" className="px-3 py-2 rounded-md hover:bg-blue-700/70 transition">Materiales</Link>
        <Link to="/works" className="px-3 py-2 rounded-md hover:bg-blue-700/70 transition">Obras</Link>
        <Link to="/movements" className="px-3 py-2 rounded-md hover:bg-blue-700/70 transition">Movimientos</Link>
        <Link to="/stock" className="px-3 py-2 rounded-md hover:bg-blue-700/70 transition">Stock</Link>
      </nav>

      {/* Contenido principal con animación */}
      <main className="flex-1 ml-56 relative z-10">
        <div key={pageKey} className="page-enter">
          {isHome ? (
            <div className="relative h-screen flex flex-col justify-center items-center text-center px-4">
              <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent drop-shadow-lg animate-gradient-move">
                Grupo Ipurre E.I.R.L.
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl animate-fadeIn delay-200">
                Construyendo el futuro con calidad, compromiso y excelencia.
              </p>
            </div>
          ) : (
            <div className="p-8 bg-white/80 backdrop-blur-md rounded-xl shadow-xl text-gray-900 m-6">
              <Outlet />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
