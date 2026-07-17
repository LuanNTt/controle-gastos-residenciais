import { useEffect, useState } from "react";
import { totaisApi } from "../api/totais";
import { ApiError } from "../api/client";
import type { TotaisGerais } from "../types";
import { Aviso } from "../components/Aviso";

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function TotaisPage() {
  const [totais, setTotais] = useState<TotaisGerais | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function carregarTotais() {
    setCarregando(true);
    try {
      const dados = await totaisApi.obter();
      setTotais(dados);
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível carregar os totais.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => { carregarTotais(); }, []);

  return (
    <section className="pagina">
      <div className="pagina__cabecalho">
        <h2>Totais</h2>
        <button type="button" className="botao botao--secundario botao--pequeno" onClick={carregarTotais} disabled={carregando}>
          {carregando ? "Atualizando..." : "Atualizar"}
        </button>
      </div>

      {erro && <Aviso tipo="erro" mensagem={erro} onFechar={() => setErro(null)} />}

      {carregando && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
          {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: "20px" }}></div>)}
        </div>
      )}

      {!carregando && totais && (
        <div className="tabela-wrapper">
          <table className="tabela">
            <thead>
              <tr><th>Pessoa</th><th>Receitas</th><th>Despesas</th><th>Saldo</th></tr>
            </thead>
            <tbody>
              {totais.pessoas.length === 0 && (
                <tr><td colSpan={4} className="tabela__vazio">Nenhuma pessoa cadastrada ainda.</td></tr>
              )}
              {totais.pessoas.map((pessoa) => (
                <tr key={pessoa.pessoaId}>
                  <td>{pessoa.nome}</td>
                  <td className="valor-monetario valor-monetario--positivo">{formatarMoeda(pessoa.totalReceitas)}</td>
                  <td className="valor-monetario valor-monetario--negativo">{formatarMoeda(pessoa.totalDespesas)}</td>
                  <td className={`valor-monetario ${pessoa.saldo >= 0 ? "valor-monetario--positivo" : "valor-monetario--negativo"}`}>
                    {formatarMoeda(pessoa.saldo)}
                  </td>
                </tr>
              ))}
            </tbody>
            {totais.pessoas.length > 0 && (
              <tfoot>
                <tr className="tabela__total-geral">
                  <td>Total geral</td>
                  <td className="valor-monetario valor-monetario--positivo">{formatarMoeda(totais.totalReceitasGeral)}</td>
                  <td className="valor-monetario valor-monetario--negativo">{formatarMoeda(totais.totalDespesasGeral)}</td>
                  <td className={`valor-monetario ${totais.saldoGeral >= 0 ? "valor-monetario--positivo" : "valor-monetario--negativo"}`}>
                    {formatarMoeda(totais.saldoGeral)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      )}
    </section>
  );
}