import api from "./api";

export async function listarParticipantes() {
    const response = await api.get("/participantes");
    return response.data;
}

export async function buscarParticipante(id) {
    const response = await api.get(`/participantes/${id}`);
    return response.data;
}

export async function criarParticipante(participante) {
    const response = await api.post("/participantes", participante);
    return response.data;
}

export async function atualizarParticipante(id, participante) {
    const response = await api.put(`/participantes/${id}`, participante);
    return response.data;
}

export async function inativarParticipante(id) {
    await api.patch(`/participantes/${id}/inativar`);
}