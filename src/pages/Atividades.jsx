import { useEffect, useState } from "react";

import {
    listarAtividades,
    criarAtividade,
    inativarAtividade
} from "../services/atividadeService";

function Atividades() {

    const [atividades, setAtividades] = useState([]);

    async function carregarAtividades() {
        const dados = await listarAtividades();
        setAtividades(dados);
    }

    useEffect(() => {
        carregarAtividades();
    }, []);

    async function handleCadastrar(event) {

        event.preventDefault();

        const atividade = {
            nome: event.target.nome.value,
            descricao: event.target.descricao.value,
            dataHoraInicio: event.target.dataHoraInicio.value,
            dataHoraFinal: event.target.dataHoraFinal.value,
            quantidadeVagas: Number(event.target.quantidadeVagas.value)
        };

        await criarAtividade(atividade);

        event.target.reset();

        await carregarAtividades();
    }

    async function handleInativar(id) {

        await inativarAtividade(id);

        await carregarAtividades();
    }

    return (
        <div>

            <h1>Atividades</h1>

            <h2>Cadastrar atividade</h2>

            <form onSubmit={handleCadastrar}>

                <div>
                    <label>Nome</label>

                    <input
                        name="nome"
                        required
                    />
                </div>

                <div>
                    <label>Descrição</label>

                    <textarea
                        name="descricao"
                        required
                    />
                </div>

                <div>
                    <label>Data e hora de início</label>

                    <input
                        type="datetime-local"
                        name="dataHoraInicio"
                        required
                    />
                </div>

                <div>
                    <label>Data e hora final</label>

                    <input
                        type="datetime-local"
                        name="dataHoraFinal"
                        required
                    />
                </div>

                <div>
                    <label>Quantidade de vagas</label>

                    <input
                        type="number"
                        name="quantidadeVagas"
                        min="1"
                        required
                    />
                </div>

                <button type="submit">
                    Cadastrar
                </button>

            </form>

            <hr />

            <h2>Atividades cadastradas</h2>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Início</th>
                        <th>Final</th>
                        <th>Vagas</th>
                        <th>Situação</th>
                        <th>Ações</th>
                    </tr>

                </thead>

                <tbody>

                    {atividades.map((atividade) => (

                        <tr key={atividade.idAtividade}>

                            <td>
                                {atividade.idAtividade}
                            </td>

                            <td>
                                {atividade.nome}
                            </td>

                            <td>
                                {atividade.descricao}
                            </td>

                            <td>
                                {atividade.dataHoraInicio}
                            </td>

                            <td>
                                {atividade.dataHoraFinal}
                            </td>

                            <td>
                                {atividade.quantidadeVagas}
                            </td>

                            <td>
                                {atividade.situacao}
                            </td>

                            <td>

                                {atividade.situacao === "ATIVA" && (

                                    <button
                                        onClick={() =>
                                            handleInativar(
                                                atividade.idAtividade
                                            )
                                        }
                                    >
                                        Inativar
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

export default Atividades;