import { useState, useRef } from "react";
import * as XLSX from "xlsx";
import Swal from "sweetalert2";

const PAGE_SIZE = 8;

export default function ImportExcelPreview({ onSuccess }) {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const paginated = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setPage(1);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, { type: "binary" });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      setData(XLSX.utils.sheet_to_json(worksheet));
    };
    reader.readAsBinaryString(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (
      dropped &&
      (dropped.name.endsWith(".xlsx") || dropped.name.endsWith(".xls"))
    ) {
      handleFileChange({ target: { files: [dropped] } });
    }
  };

  const handleReset = () => {
    setFile(null);
    setData([]);
    setPage(1);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/employees/import", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Error al importar");

      const { inserted = [], skipped = [] } = result;

      // Construir detalle de saltados para el HTML del Swal
      const skippedHtml =
        skipped.length > 0
          ? `<div style="margin-top:12px;text-align:left;">
            <p style="font-size:13px;font-weight:600;color:#92400e;margin-bottom:6px;">
              ${skipped.length} registro${skipped.length > 1 ? "s" : ""} no importado${skipped.length > 1 ? "s" : ""}:
            </p>
            <ul style="font-size:12px;color:#78350f;list-style:none;padding:0;margin:0;max-height:140px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
              ${skipped
                .map(
                  (emp) =>
                    `<li style="background:#fef3c7;border:1px solid #fde68a;border-radius:6px;padding:5px 8px;">
                  <span style="font-weight:600;">${emp.name || emp.nombre || "—"}</span>
                  ${emp.email || emp.correo ? `<span style="color:#a16207;"> · ${emp.email || emp.correo}</span>` : ""}
                  <br/><span style="color:#b45309;">${emp.reason}</span>
                </li>`,
                )
                .join("")}
            </ul>
           </div>`
          : "";

      handleReset();

      let icon = "success";
      let title = "Importación completada";
      let messageHtml = "";

      // Caso 1: Nada se importó (todos duplicados)
      if (inserted.length === 0 && skipped.length > 0) {
        icon = "warning";
        title = "No se importaron registros";
        messageHtml = `
    <p style="font-size:14px;color:#374151;">
      Todos los registros ya existían en el sistema.
    </p>
  `;
      }

      // Caso 2: Algunos sí, otros no
      else if (inserted.length > 0 && skipped.length > 0) {
        icon = "warning";
        title = "Importación parcial";
        messageHtml = `
    <p style="font-size:14px;color:#374151;">
      <strong style="color:#16a34a;font-size:1.1em;">${inserted.length}</strong>
      empleado${inserted.length !== 1 ? "s" : ""} importado${inserted.length !== 1 ? "s" : ""}.
    </p>
  `;
      }

      // Caso 3: Todo perfecto
      else if (inserted.length > 0 && skipped.length === 0) {
        messageHtml = `
    <p style="font-size:14px;color:#374151;">
      <strong style="color:#16a34a;font-size:1.1em;">${inserted.length}</strong>
      empleado${inserted.length !== 1 ? "s" : ""} importado${inserted.length !== 1 ? "s" : ""} correctamente.
    </p>
  `;
      }

      await Swal.fire({
        icon,
        title,
        html: `
    ${messageHtml}
    ${skippedHtml}
  `,
        confirmButtonColor: "#4f46e5",
        confirmButtonText: "Aceptar",
      });
      // Llamar al callback para cerrar modal y refrescar tabla
      if (onSuccess) onSuccess();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo importar el archivo",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Zona drag & drop */}
      {!file && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-indigo-200 rounded-xl p-10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition-all duration-150 group"
        >
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
            <svg
              className="w-7 h-7 text-indigo-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
              />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">
              Arrastra tu archivo aquí
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              o haz clic para seleccionar
            </p>
          </div>
          <span className="text-xs text-indigo-500 font-medium bg-indigo-50 px-3 py-1 rounded-full">
            .xlsx o .xls
          </span>
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}

      {/* Archivo seleccionado */}
      {file && (
        <div className="flex items-center gap-3 px-4 py-3 bg-indigo-50 border border-indigo-200 rounded-xl">
          <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4 text-indigo-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {file.name}
            </p>
            <p className="text-xs text-gray-500">
              {data.length} registros encontrados
            </p>
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-white transition-all"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Tabla previsualización */}
      {data.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Previsualización
            </p>
            <p className="text-xs text-gray-400">
              {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, data.length)} de {data.length}
            </p>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    {columns.map((col) => (
                      <th
                        key={col}
                        className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginated.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      {columns.map((col) => (
                        <td
                          key={col}
                          className="px-4 py-2.5 text-xs text-gray-600 whitespace-nowrap max-w-40 truncate"
                        >
                          {row[col] ?? "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación de la preview */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="text-xs font-semibold text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed px-2 py-1 rounded hover:bg-gray-200 transition-colors"
                >
                  ← Anterior
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-7 h-7 rounded-md text-xs font-semibold transition-all ${
                          page === p
                            ? "bg-indigo-600 text-white"
                            : "text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {p}
                      </button>
                    ),
                  )}
                </div>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="text-xs font-semibold text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed px-2 py-1 rounded hover:bg-gray-200 transition-colors"
                >
                  Siguiente →
                </button>
              </div>
            )}
          </div>

          {/* Botón importar */}
          <div className="flex justify-end mt-4">
            <button
              onClick={handleUpload}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-all duration-150 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg
                    className="w-4 h-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Importando...
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  Importar {data.length} registros
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
