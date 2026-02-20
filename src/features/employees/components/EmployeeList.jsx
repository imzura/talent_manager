import { useState } from "react";
import Button from "../../../shared/components/Button";

function SkillsCell({ skills }) {
  const [expanded, setExpanded] = useState(false);

  if (!skills) return <span className="text-gray-400">—</span>;

  const list = skills
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (list.length <= 1) {
    return (
      <span className="inline-flex px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs font-medium">
        {list[0] || "—"}
      </span>
    );
  }

  const VISIBLE = 2;
  const visible = list.slice(0, VISIBLE);
  const hidden = list.slice(VISIBLE);

  return (
    <div className="flex flex-wrap gap-1 max-w-55">
      {visible.map((skill, i) => (
        <span
          key={i}
          className="inline-flex px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs font-medium"
        >
          {skill}
        </span>
      ))}

      {!expanded && hidden.length > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="inline-flex px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-500 text-xs font-semibold hover:bg-indigo-100 transition-colors"
        >
          +{hidden.length} más
        </button>
      )}

      {expanded &&
        hidden.map((skill, i) => (
          <span
            key={VISIBLE + i}
            className="inline-flex px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-xs font-medium"
          >
            {skill}
          </span>
        ))}

      {expanded && (
        <button
          onClick={() => setExpanded(false)}
          className="inline-flex px-2 py-0.5 rounded-md bg-gray-200 text-gray-500 text-xs font-semibold hover:bg-gray-300 transition-colors"
        >
          Ver menos
        </button>
      )}
    </div>
  );
}

function EmployeeList({ employees, onEdit, onDelete }) {
  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  if (employees.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">👥</div>
        <p className="text-sm">No se encontraron empleados</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Nombre
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Cédula
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Correo
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Rol
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Habilidades
            </th>
            <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">
              Disciplina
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
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="hover:bg-indigo-50/50 transition-colors duration-100"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-500 to-indigo-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {getInitials(employee.name)}
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    {employee.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                {employee.document}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {employee.email}
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-600 text-xs font-semibold">
                  {employee.role}
                </span>
              </td>
              <td className="px-6 py-4">
                <SkillsCell skills={employee.skills} />
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {employee.discipline_name || "—"}
              </td>
              <td className="px-6 py-4">
                {employee.status ? (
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
                  <Button variant="secondary" onClick={() => onEdit(employee)}>
                    Editar
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => onDelete(employee.id)}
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

export default EmployeeList;
