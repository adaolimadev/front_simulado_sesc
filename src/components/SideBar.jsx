import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>Sesc</h2>

            <nav>
                <NavLink to="/participantes">
                    Participantes
                </NavLink>

                <NavLink to="/atividades">
                    Atividades
                </NavLink>

                <NavLink to="/inscricoes">
                    Inscrições
                </NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;