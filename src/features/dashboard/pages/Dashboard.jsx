import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../../shared/components/Card";

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDisciplines: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [empRes, discRes] = await Promise.all([
        fetch("http://localhost:4000/api/employees"),
        fetch("http://localhost:4000/api/disciplines"),
      ]);
      const [employees, disciplines] = await Promise.all([
        empRes.json(),
        discRes.json(),
      ]);
      setStats({
        totalEmployees: employees.length,
        totalDisciplines: disciplines.length,
      });
    } catch (e) {
      console.error("Error fetching stats:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Resumen general del sistema
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {/* Empleados */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  />
                </svg>
              </div>
              <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full">
                Total
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-1">Empleados</p>
            {loading ? (
              <div className="h-9 w-16 bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <p className="text-4xl font-bold text-gray-900 tracking-tight">
                {stats.totalEmployees}
              </p>
            )}
          </div>
          <div className="h-1 bg-linear-to-r from-indigo-500 to-indigo-300" />
        </Card>

        {/* Disciplinas */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
                  />
                </svg>
              </div>
              <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full">
                Total
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-1">
              Disciplinas
            </p>
            {loading ? (
              <div className="h-9 w-16 bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <p className="text-4xl font-bold text-gray-900 tracking-tight">
                {stats.totalDisciplines}
              </p>
            )}
          </div>
          <div className="h-1 bg-linear-to-r from-indigo-500 to-indigo-300" />
        </Card>
      </div>

      {/* Acceso Rápido */}
      <h2 className="text-base font-bold text-gray-900 mb-4">Acceso Rápido</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link to="/disciplines">
          <Card className="hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <svg
                    className="w-5 h-5 text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
                    />
                  </svg>
                </div>
                <svg
                  className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                Gestionar Disciplinas
              </h3>
              <p className="text-xs text-gray-500">
                Crear, editar y eliminar disciplinas del sistema
              </p>
            </div>
          </Card>
        </Link>

        <Link to="/employees">
          <Card className="hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <svg
                    className="w-5 h-5 text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                    />
                  </svg>
                </div>
                <svg
                  className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                Gestionar Empleados
              </h3>
              <p className="text-xs text-gray-500">
                Crear, editar y eliminar empleados del sistema
              </p>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
