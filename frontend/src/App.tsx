import { useState } from "react";
import { PessoasPage } from "./pages/PessoasPage";
import { TransacoesPage } from "./pages/TransacoesPage";
import { TotaisPage } from "./pages/TotaisPage";

type Aba = "pessoas" | "transacoes" | "totais";

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState<Aba>("pessoas");

  return (
    <div className="app">
      <header className="app__cabecalho">
        <div className="app__marca">
          <span className="app__marca-icone">R$</span>
          <div>
            <h1>Controle de Gastos Residenciais</h1>
            <p>Cadastre pessoas, registre transações e acompanhe o saldo da casa.</p>
          </div>
        </div>
      </header>

      <nav className="app__nav">
        <button className={`app__nav-item ${abaAtiva === "pessoas" ? "app__nav-item--ativo" : ""}`} onClick={() => setAbaAtiva("pessoas")}>Pessoas</button>
        <button className={`app__nav-item ${abaAtiva === "transacoes" ? "app__nav-item--ativo" : ""}`} onClick={() => setAbaAtiva("transacoes")}>Transações</button>
        <button className={`app__nav-item ${abaAtiva === "totais" ? "app__nav-item--ativo" : ""}`} onClick={() => setAbaAtiva("totais")}>Totais</button>
      </nav>

      <main>
        {abaAtiva === "pessoas" && <PessoasPage />}
        {abaAtiva === "transacoes" && <TransacoesPage />}
        {abaAtiva === "totais" && <TotaisPage />}
      </main>
    </div>
  );
}