import { useEffect, useState } from "react";

import {
    listarInscricoes,
    criarInscricao,
    cancelarInscricao
} from "../services/inscricaoService";

import {
    listarParticipantes
} from "../services/participanteService";

import {
    listarAtividades
} from "../services/atividadeService";

function Inscricoes() {

    const [inscricoes, setInscricoes] = useState([]);

    const [participantes, setParticipantes] = useState([]);

    const [atividades, setAtividades] = useState([]);

    const [participanteSelecionado, setParticipanteSelecionado] =
        useState("");

    const [atividadeSelecionada, setAtividadeSelecionada] =
        useState("");


    async function carregarDados() {

        const [
            dadosInscricoes,
            dadosParticipantes,
            dadosAtividades
        ] = await Promise.all([

            listarInscricoes(),
            listarParticipantes(),
            listarAtividades()

        ]);

        setInscricoes(dadosInscricoes);
        setParticipantes(dadosParticipantes);
        setAtividades(dadosAtividades);
    }


    useEffect(() => {

        carregarDados();

    }, []);


    async function handleCadastrar(event) {

        event.preventDefault();

        if (!participanteSelecionado || !atividadeSelecionada) {
            return;
        }

        await criarInscricao(
            participanteSelecionado,
            atividadeSelecionada
        );

        setParticipanteSelecionado("");
        setAtividadeSelecionada("");

        await carregarDados();
    }


    async function handleCancelar(
        idParticipante,
        idAtividade
    ) {

        await cancelarInscricao(
            idParticipante,
            idAtividade
        );

        await carregarDados();
    }


    return (
        <div>

            <h1>Inscrições</h1>


            <h2>Nova inscrição</h2>

            <form onSubmit={handleCadastrar}>

                <div>

                    <label>
                        Participante
                    </label>

                    <select
                        value={participanteSelecionado}
                        onChange={(event) =>
                            setParticipanteSelecionado(
                                event.target.value
                            )
                        }
                        required
                    >

                        <option value="">
                            Selecione um participante
                        </option>

                        {participantes
                            .filter(
                                (participante) =>
                                    participante.situacao === "ATIVA"
                            )
                            .map((participante) => (

                                <option
                                    key={participante.idParticipante}
                                    value={participante.idParticipante}
                                >
                                    {participante.nome}
                                </option>

                            ))}

                    </select>

                </div>


                <div>

                    <label>
                        Atividade
                    </label>

                    <select
                        value={atividadeSelecionada}
                        onChange={(event) =>
                            setAtividadeSelecionada(
                                event.target.value
                            )
                        }
                        required
                    >

                        <option value="">
                            Selecione uma atividade
                        </option>

                        {atividades
                            .filter(
                                (atividade) =>
                                    atividade.situacao === "ATIVA"
                            )
                            .map((atividade) => (

                                <option
                                    key={atividade.idAtividade}
                                    value={atividade.idAtividade}
                                >
                                    {atividade.nome}
                                </option>

                            ))}

                    </select>

                </div>


                <button type="submit">
                    Realizar inscrição
                </button>

            </form>


            <hr />


            <h2>Inscrições cadastradas</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Participante</th>
                        <th>Atividade</th>
                        <th>Data</th>
                        <th>Situação</th>
                        <th>Ações</th>
                    </tr>

                </thead>


                <tbody>

                    {inscricoes.map((inscricao) => (

                        <tr key={inscricao.idInscricao}>

                            <td>
                                {inscricao.idInscricao}
                            </td>

                            <td>
                                {inscricao.participante?.nome}
                            </td>

                            <td>
                                {inscricao.atividade?.nome}
                            </td>

                            <td>
                                {inscricao.dataHoraInscricao}
                            </td>

                            <td>
                                {inscricao.situacao}
                            </td>

                            <td>

                                {inscricao.situacao === "ATIVA" && (

                                    <button
                                        onClick={() =>
                                            handleCancelar(
                                                inscricao.participante.idParticipante,
                                                inscricao.atividade.idAtividade
                                            )
                                        }
                                    >
                                        Cancelar
                                    </button>

                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Inscricoes;