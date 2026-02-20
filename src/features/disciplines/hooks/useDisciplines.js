import { useState, useEffect } from "react";
import { disciplinesService } from "../services/disciplinesService";
import Swal from "sweetalert2";

export function useDisciplines() {
  const [disciplines, setDisciplines] = useState([]);
  const [filteredDisciplines, setFilteredDisciplines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchDisciplines();
  }, []);

  useEffect(() => {
    filterDisciplines();
  }, [searchTerm, disciplines]);

  const fetchDisciplines = async () => {
    setLoading(true);
    try {
      const data = await disciplinesService.getAll();
      setDisciplines(data);
      setFilteredDisciplines(data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron cargar las disciplinas",
      });
    } finally {
      setLoading(false);
    }
  };

  const filterDisciplines = () => {
    if (!searchTerm.trim()) {
      setFilteredDisciplines(disciplines);
    } else {
      const filtered = disciplines.filter((discipline) =>
        discipline.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredDisciplines(filtered);
    }
  };

  const createDiscipline = async (data) => {
    try {
      await disciplinesService.create(data);
      await fetchDisciplines();
      Swal.fire({
        icon: "success",
        title: "Éxito",
        text: "Disciplina creada correctamente",
        timer: 2000,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo crear la disciplina",
      });
    }
  };

  const updateDiscipline = async (id, data) => {
    try {
      await disciplinesService.update(id, data);
      await fetchDisciplines();
      Swal.fire({
        icon: "success",
        title: "Éxito",
        text: "Disciplina actualizada correctamente",
        timer: 2000,
      });
    } catch (error) {
      // Muestra el mensaje exacto del backend (ej: "tiene empleados activos asociados")
      Swal.fire({
        icon: "error",
        title: "No se puede actualizar",
        text: error.message || "No se pudo actualizar la disciplina",
      });
    }
  };

  const deleteDiscipline = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await disciplinesService.delete(id);
        await fetchDisciplines();
        Swal.fire({
          icon: "success",
          title: "Eliminada",
          text: "La disciplina ha sido eliminada",
          timer: 2000,
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo eliminar la disciplina",
        });
      }
    }
  };

  return {
    disciplines: filteredDisciplines,
    loading,
    searchTerm,
    setSearchTerm,
    createDiscipline,
    updateDiscipline,
    deleteDiscipline,
    refreshDisciplines: fetchDisciplines,
  };
}
