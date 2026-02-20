import Button from "../../../shared/components/Button";

function DisciplineList({ disciplines, onEdit, onDelete }) {
  if (disciplines.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">🎯</div>
        <p className="text-sm">No se encontraron disciplinas</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider w-16">
              ID
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Nombre
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Descripción
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Estado
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {disciplines.map((discipline) => (
            <tr
              key={discipline.id}
              className="hover:bg-indigo-50/50 transition-colors duration-100"
            >
              <td className="px-6 py-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-gray-100 text-xs font-bold text-gray-500">
                  {discipline.id}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                {discipline.name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 max-w-md">
                {discipline.description || "—"}
              </td>
              <td className="px-6 py-4">
                {discipline.status ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Activo
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    Inactivo
                  </span>
                )}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => onEdit(discipline)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => onDelete(discipline.id)}
                  >
                    Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DisciplineList;
