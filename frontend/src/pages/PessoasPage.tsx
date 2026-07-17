import { useEffect, useState } from "react";
import { pessoasApi } from "../api/pessoas";
import { ApiError } from "../api/client";
import type { Pessoa } from "../types";
import { Aviso } from "../components/Aviso";

export function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [carregandoLista, setCarregandoLista] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function carregarPessoas() {
    try {
      const dados = await pessoasApi.listar();
      setPessoas(dados);
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível carregar as pessoas.");
    } finally {
      setCarregandoLista(false);
    }
  }

  useEffect(() => {
    carregarPessoas();
  }, []);

  async function handleCriar(event: React.FormEvent) {
    event.preventDefault();
    setErro(null);

    const idadeNumero = Number(idade);
    if (!nome.trim() || Number.isNaN(idadeNumero)) {
      setErro("Preencha nome e idade corretamente.");
      return;
    }

    setCarregando(true);
    try {
      await pessoasApi.criar({ nome: nome.trim(), idade: idadeNumero });
      setNome("");
      setIdade("");
      await carregarPessoas();
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível cadastrar a pessoa.");
    } finally {
      setCarregando(false);
    }
  }

  async function handleDeletar(id: string, nomePessoa: string) {
    const confirmou = window.confirm(
      `Excluir "${nomePessoa}"? Todas as transações dessa pessoa também serão excluídas.`
    );
    if (!confirmou) return;

    setErro(null);
    try {
      await pessoasApi.deletar(id);
      await carregarPessoas();
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível excluir a pessoa.");
    }
  }

  return (
    <section className="pagina">
      <h2>Pessoas</h2>

      <form className="formulario" onSubmit={handleCriar}>
        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome completo" />
        </div>
        <div className="campo campo--curto">
          <label htmlFor="idade">Idade</label>
          <input id="idade" type="number" min={0} value={idade} onChange={(e) => setIdade(e.target.value)} placeholder="Idade" />
        </div>
        <button type="submit" className="botao botao--primario" disabled={carregando}>
          {carregando && <span className="spinner"></span>}
          {carregando ? "Salvando..." : "Cadastrar pessoa"}
        </button>
      </form>

      {erro && <Aviso tipo="erro" mensagem={erro} onFechar={() => setErro(null)} />}

      <div className="tabela-wrapper">
        <table className="tabela">
          <thead>
            <tr><th>Nome</th><th>Idade</th><th>Situação</th><th></th></tr>
          </thead>
          <tbody>
            {carregandoLista && (
              <>
                {[1, 2].map((i) => (
                  <tr key={i}>
                    <td><div className="skeleton" style={{ width: "60%" }}></div></td>
                    <td><div className="skeleton" style={{ width: "40%" }}></div></td>
                    <td><div className="skeleton" style={{ width: "70%" }}></div></td>
                    <td></td>
                  </tr>
                ))}
              </>
            )}
            {!carregandoLista && pessoas.length === 0 && (
              <tr><td colSpan={4} className="tabela__vazio">Nenhuma pessoa cadastrada ainda.</td></tr>
            )}
            {!carregandoLista && pessoas.map((pessoa) => (
              <tr key={pessoa.id}>
                <td>{pessoa.nome}</td>
                <td>{pessoa.idade} anos</td>
                <td>
                  {pessoa.ehMenorDeIdade
                    ? <span className="etiqueta etiqueta--alerta">Menor de idade</span>
                    : <span className="etiqueta">Maior de idade</span>}
                </td>
                <td className="tabela__acoes">
                  <button type="button" className="botao botao--perigo botao--pequeno" onClick={() => handleDeletar(pessoa.id, pessoa.nome)}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}