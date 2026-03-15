import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Usuarios from "./Usuarios";
import Manager from "./Manager";

function App() {
  const [activeTab, setActiveTab] = useState("usuarios");

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Sistema de Gestión</h1>
        <p className="app-subtitle">Administra usuarios y managers desde un solo lugar</p>
      </header>

      <nav className="tab-nav">
        <button
          className={`tab-btn ${activeTab === "usuarios" ? "active" : ""}`}
          onClick={() => setActiveTab("usuarios")}
        >
          Usuarios
        </button>
        <button
          className={`tab-btn ${activeTab === "managers" ? "active" : ""}`}
          onClick={() => setActiveTab("managers")}
        >
          Managers
        </button>
      </nav>

      <div className="tab-content">
        {activeTab === "usuarios" ? <Usuarios /> : <Manager />}
      </div>
    </div>
  );
}

export default App;
