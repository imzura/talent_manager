const API_URL = "http://localhost:4000/api/disciplines";

export const disciplinesService = {
  getAll: async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener disciplinas");
    return await response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error("Error al obtener disciplina");
    return await response.json();
  },

  create: async (data) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Error al crear disciplina");
    return await response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    // Leer el JSON siempre para obtener el mensaje de error del backend
    const json = await response.json();
    if (!response.ok)
      throw new Error(json.message || "Error al actualizar disciplina");
    return json;
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar disciplina");
    return await response.json();
  },
};
