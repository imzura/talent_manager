import { useState } from "react";
import { useDisciplines } from "../hooks/useDisciplines";
import Card from "../../../shared/components/Card";
import Button from "../../../shared/components/Button";
import Modal from "../../../shared/components/Modal";
import DisciplineForm from "../components/DisciplineForm";
import DisciplineList from "../components/DisciplineList";

function DisciplinesPage() {
  const {
    disciplines,
    loading,
    searchTerm,
    setSearchTerm,
    createDiscipline,
    updateDiscipline,
    deleteDiscipline,
  } = useDisciplines();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState(null);

  const handleCreate = () => {
    setSelectedDiscipline(null);
    setIsModalOpen(true);
  };
  const handleEdit = (d) => {
    setSelectedDiscipline(d);
    setIsModalOpen(true);
  };
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedDiscipline(null);
  };
  const handleDelete = async (id) => {
    await deleteDiscipline(id);
  };
  const handleSubmit = async (data) => {
    if (selectedDiscipline) await updateDiscipline(selectedDiscipline.id, data);
    else await createDiscipline(data);
    handleClose();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Gestión de Disciplinas
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Administra las disciplinas del sistema
          </p>
        </div>
        <Button onClick={handleCreate}>+ Nueva Disciplina</Button>
      </div>

      {/* Buscador */}
      <Card className="mb-5">
        <div className="px-4 py-3.5 flex items-center gap-3">
          <svg
            className="w-4 h-4 text-gray-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Buscar disciplina por nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 text-sm text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-gray-400 hover:text-gray-600 text-lg leading-none transition-colors"
            >
              ×
            </button>
          )}
        </div>
      </Card>

      {/* Tabla */}
      <Card>
        {loading ? (
          <div className="text-center py-16 text-gray-400 text-sm">
            Cargando disciplinas...
          </div>
        ) : (
          <DisciplineList
            disciplines={disciplines}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={selectedDiscipline ? "Editar Disciplina" : "Nueva Disciplina"}
      >
        <DisciplineForm
          onSubmit={handleSubmit}
          initialData={selectedDiscipline}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
}

export default DisciplinesPage;
