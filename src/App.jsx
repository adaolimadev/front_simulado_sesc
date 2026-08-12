import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Participantes from "./pages/Participantes";
import Atividades from "./pages/Atividades";
import Inscricoes from "./pages/Inscricoes";

function App() {
    return (
        <BrowserRouter>

            <div className="app">

                <Sidebar />

                <main className="content">

                    <Routes>

                        <Route
                            path="/"
                            element={<Navigate to="/participantes" />}
                        />

                        <Route
                            path="/participantes"
                            element={<Participantes />}
                        />

                        <Route
                            path="/atividades"
                            element={<Atividades />}
                        />

                        <Route
                            path="/inscricoes"
                            element={<Inscricoes />}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;