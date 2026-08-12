import api from "./api";

export async function listarInscricoes() {
    const response = await api.get("/inscricoes");
    return response.data;
}

export async function buscarInscricao(idParticipante, idAtividade) {
    const response = await api.get(
        `/inscricoes/participante/${idParticipante}/atividade/${idAtividade}`
    );

    return response.data;
}

export async function criarInscricao(idParticipante, idAtividade) {
    const response = await api.post(
        `/inscricoes/participante/${idParticipante}/atividade/${idAtividade}`
    );

    return response.data;
}

export async function cancelarInscricao(idParticipante, idAtividade) {
    await api.put(
        `/inscricoes/participante/${idParticipante}/atividade/${idAtividade}/cancelar`
    );
}