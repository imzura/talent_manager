import { Link, useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/disciplines", label: "Disciplinas" },
    { to: "/employees", label: "Empleados" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-gray-900 shadow-lg sticky top-0 z-40">
        <div className="w-full px-8">
          <div
            className="grid h-16"
            style={{ gridTemplateColumns: "1fr auto 1fr" }}
          >
            {/* Título — izquierda */}
            <div className="flex items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-900/40">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                    />
                  </svg>
                </div>
                <span className="text-white font-bold text-base tracking-tight">
                  Sistema de Gestión
                </span>
              </div>
            </div>

            {/* Menú — centrado */}
            <div className="flex items-center gap-1">
              {links.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive(to)
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-gray-400 hover:text-white hover:bg-white/8"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Espacio derecho para equilibrar el grid */}
            <div />
          </div>
        </div>
      </nav>

      {/* Contenido principal — ancho completo */}
      <main className="w-full px-8 py-8">{children}</main>
    </div>
  );
}

export default Layout;
