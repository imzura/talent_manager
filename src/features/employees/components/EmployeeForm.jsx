import { useState, useEffect } from "react";
import Input from "../../../shared/components/Input";
import Button from "../../../shared/components/Button";

function EmployeeForm({
  onSubmit,
  initialData = null,
  onCancel,
  disciplines = [],
}) {
  const [formData, setFormData] = useState({
    name: "",
    document: "",
    email: "",
    role: "",
    skills: "",
    discipline_id: "",
    status: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        document: initialData.document || "",
        email: initialData.email || "",
        role: initialData.role || "",
        skills: initialData.skills || "",
        discipline_id: initialData.discipline_id || "",
        status: initialData.status !== undefined ? initialData.status : true,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, discipline_id: parseInt(formData.discipline_id) });
    if (!initialData) {
      setFormData({
        name: "",
        document: "",
        email: "",
        role: "",
        skills: "",
        discipline_id: "",
        status: true,
      });
    }
  };

  // Solo mostrar disciplinas activas
  const activeDisciplines = disciplines.filter((d) => d.status === true);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Nombre completo"
        required
      />
      <Input
        label="Cédula"
        type="number"
        name="document"
        value={formData.document}
        onChange={handleChange}
        placeholder="1234567890"
        required
      />
      <Input
        label="Correo Electrónico"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="email@ejemplo.com"
        required
      />
      <Input
        label="Rol"
        name="role"
        value={formData.role}
        onChange={handleChange}
        placeholder="Cargo"
        required
      />
      <Input
        label="Habilidades"
        name="skills"
        value={formData.skills}
        onChange={handleChange}
        placeholder="Habilidades separadas por coma"
        required
      />

      {/* Disciplina — solo activas */}
      <div>
        <label
          htmlFor="discipline_id"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Disciplina <span className="text-red-500">*</span>
        </label>
        <select
          id="discipline_id"
          name="discipline_id"
          value={formData.discipline_id}
          onChange={handleChange}
          required
          className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-800 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 appearance-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 0.85rem center",
          }}
        >
          <option value="">Seleccione una disciplina</option>
          {activeDisciplines.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Toggle estado — mismo diseño que DisciplineForm, solo al editar */}
      {initialData && (
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
          <div>
            <p className="text-sm font-semibold text-gray-700">Estado</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {formData.status
                ? "El empleado está activo"
                : "El empleado está inactivo"}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={formData.status}
            onClick={() =>
              setFormData((prev) => ({ ...prev, status: !prev.status }))
            }
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              formData.status ? "bg-green-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                formData.status ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      )}

      {/* Botones */}
      <div className="flex justify-end gap-2 pt-1">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" variant="primary">
          {initialData ? "Actualizar" : "Crear"}
        </Button>
      </div>
    </form>
  );
}

export default EmployeeForm;
