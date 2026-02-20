import { useState, useEffect } from "react";
import { useEmployees } from "../hooks/useEmployees";
import { disciplinesService } from "../../disciplines/services/disciplinesService";
import Card from "../../../shared/components/Card";
import Modal from "../../../shared/components/Modal";
import Pagination from "../../../shared/components/Pagination";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import ImportExcelPreview from "../components/ImportExcel";

function EmployeesPage() {
  const {
    employees,
    loading,
    searchTerm,
    setSearchTerm,
    currentPage,
    totalPages,
    setCurrentPage,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    refreshEmployees, // expuesto por useEmployees
  } = useEmployees();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [disciplines, setDisciplines] = useState([]);

  useEffect(() => {
    disciplinesService.getAll().then(setDisciplines).catch(console.error);
  }, []);

  const handleCreate = () => {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  };
  const handleEdit = (e) => {
    setSelectedEmployee(e);
    setIsModalOpen(true);
  };
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };
  const handleDelete = async (id) => {
    await deleteEmployee(id);
  };
  const handleSubmit = async (data) => {
    if (selectedEmployee) await updateEmployee(selectedEmployee.id, data);
    else await createEmployee(data);
    handleClose();
  };

  // Al terminar la importación: cierra el modal y recarga la tabla
  const handleImportSuccess = () => {
    setIsImportModalOpen(false);
    refreshEmployees();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Gestión de Empleados
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Administra los empleados del sistema
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 shadow-sm"
          >
            <svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
              />
            </svg>
            Importar Excel
          </button>
          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-all duration-150 shadow-sm hover:shadow-md hover:-translate-y-px"
          >
            + Nuevo Empleado
          </button>
        </div>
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
            placeholder="Buscar empleado por nombre o email..."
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
            Cargando empleados...
          </div>
        ) : (
          <>
            <EmployeeList
              employees={employees}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </Card>

      {/* Modal importar Excel */}
      <Modal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        title="Importar empleados desde Excel"
      >
        <ImportExcelPreview onSuccess={handleImportSuccess} />
      </Modal>

      {/* Modal crear / editar */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={selectedEmployee ? "Editar Empleado" : "Nuevo Empleado"}
      >
        <EmployeeForm
          onSubmit={handleSubmit}
          initialData={selectedEmployee}
          onCancel={handleClose}
          disciplines={disciplines}
        />
      </Modal>
    </div>
  );
}

export default EmployeesPage;
