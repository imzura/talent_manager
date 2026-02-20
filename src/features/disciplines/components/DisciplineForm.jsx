import { useState, useEffect } from "react";
import Input from "../../../shared/components/Input";
import Button from "../../../shared/components/Button";

function DisciplineForm({ onSubmit, initialData = null, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        status: initialData.status !== undefined ? initialData.status : true,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!initialData) {
      setFormData({ name: "", description: "", status: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Nombre */}
      <Input
        label="Nombre"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Ingrese el nombre de la disciplina"
        required
      />

      {/* Descripción */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Ingrese una descripción"
          rows="4"
          className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-800 placeholder-gray-400 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 resize-none"
        />
      </div>

      {/* Toggle estado — solo al editar */}
      {initialData && (
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
          <div>
            <p className="text-sm font-semibold text-gray-700">Estado</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {formData.status
                ? "La disciplina está activa"
                : "La disciplina está inactiva"}
            </p>
          </div>

          {/* Toggle corregido — controlled con onClick en vez de onChange en el div */}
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

export default DisciplineForm;
