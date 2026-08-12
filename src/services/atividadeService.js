import api from "./api";

export async function listarAtividades() {
    const response = await api.get("/atividades");
    return response.data;
}

export async function buscarAtividade(id) {
    const response = await api.get(`/atividades/${id}`);
    return response.data;
}

export async function criarAtividade(atividade) {
    const response = await api.post("/atividades", atividade);
    return response.data;
}

export async function atualizarAtividade(id, atividade) {
    const response = await api.put(`/atividades/${id}`, atividade);
    return response.data;
}

export async function inativarAtividade(id) {
    await api.patch(`/atividades/${id}/inativar`);
}