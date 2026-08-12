import { useEffect, useState } from "react";
import {
    listarParticipantes,
    criarParticipante,
    inativarParticipante
} from "../services/participanteService";

function Participantes() {

    const [participantes, setParticipantes] = useState([]);

    async function carregarParticipantes() {
        const dados = await listarParticipantes();
        setParticipantes(dados);
    }

    useEffect(() => {
        carregarParticipantes();
    }, []);

    async function handleCadastrar(event) {
        event.preventDefault();

        const participante = {
            nome: event.target.nome.value,
            cpf: event.target.cpf.value,
            email: event.target.email.value,
            dataNascimento: event.target.dataNascimento.value,
            telefone: event.target.telefone.value
        };

        await criarParticipante(participante);

        event.target.reset();

        await carregarParticipantes();
    }

    async function handleInativar(id) {
        await inativarParticipante(id);
        await carregarParticipantes();
    }

    return (
        <div>

            <h1>Participantes</h1>

            <form onSubmit={handleCadastrar}>

                <input
                    name="nome"
                    placeholder="Nome"
                    required
                />

                <input
                    name="cpf"
                    placeholder="CPF"
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="E-mail"
                    required
                />

                <input
                    name="dataNascimento"
                    type="date"
                />

                <input
                    name="telefone"
                    placeholder="Telefone"
                />

                <button type="submit">
                    Cadastrar
                </button>

            </form>

            <hr />

            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>E-mail</th>
                        <th>Situação</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>

                    {participantes.map((participante) => (

                        <tr key={participante.idParticipante}>

                            <td>{participante.idParticipante}</td>
                            <td>{participante.nome}</td>
                            <td>{participante.cpf}</td>
                            <td>{participante.email}</td>
                            <td>{participante.situacao}</td>

                            <td>
                                {participante.situacao === "ATIVA" && (
                                    <button
                                        onClick={() =>
                                            handleInativar(
                                                participante.idParticipante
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

export default Participantes;