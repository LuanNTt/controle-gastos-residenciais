import { useEffect, useMemo, useState } from "react";
import { transacoesApi } from "../api/transacoes";
import { pessoasApi } from "../api/pessoas";
import { ApiError } from "../api/client";
import type { Pessoa, Transacao, TipoTransacao } from "../types";
import { Aviso } from "../components/Aviso";

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function TransacoesPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState<TipoTransacao>("Despesa");
  const [pessoaId, setPessoaId] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [carregandoLista, setCarregandoLista] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function carregarDados() {
    try {
      const [listaTransacoes, listaPessoas] = await Promise.all([
        transacoesApi.listar(),
        pessoasApi.listar()
      ]);
      setTransacoes(listaTransacoes);
      setPessoas(listaPessoas);
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível carregar os dados.");
    } finally {
      setCarregandoLista(false);
    }
  }

  useEffect(() => { carregarDados(); }, []);

  const pessoaSelecionada = useMemo(
    () => pessoas.find((p) => p.id === pessoaId) ?? null,
    [pessoas, pessoaId]
  );
  const menorDeIdadeSelecionado = pessoaSelecionada?.ehMenorDeIdade ?? false;

  useEffect(() => {
    if (menorDeIdadeSelecionado && tipo === "Receita") {
      setTipo("Despesa");
    }
  }, [menorDeIdadeSelecionado, tipo]);

  async function handleCriar(event: React.FormEvent) {
    event.preventDefault();
    setErro(null);

    const valorNumero = Number(valor);
    if (!descricao.trim() || !pessoaId || Number.isNaN(valorNumero) || valorNumero <= 0) {
      setErro("Preencha descrição, valor (maior que zero) e selecione uma pessoa.");
      return;
    }

    setCarregando(true);
    try {
      await transacoesApi.criar({ descricao: descricao.trim(), valor: valorNumero, tipo, pessoaId });
      setDescricao("");
      setValor("");
      await carregarDados();
    } catch (e) {
      setErro(e instanceof ApiError ? e.message : "Não foi possível cadastrar a transação.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="pagina">
      <h2>Transações</h2>

      {pessoas.length === 0 && !carregandoLista && (
        <Aviso tipo="erro" mensagem="Cadastre ao menos uma pessoa antes de lançar transações." />
      )}

      <form className="formulario" onSubmit={handleCriar}>
        <div className="campo">
          <label htmlFor="pessoa">Pessoa</label>
          <select id="pessoa" value={pessoaId} onChange={(e) => setPessoaId(e.target.value)}>
            <option value="">Selecione...</option>
            {pessoas.map((pessoa) => (
              <option key={pessoa.id} value={pessoa.id}>
                {pessoa.nome} {pessoa.ehMenorDeIdade ? "(menor de idade)" : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="descricao">Descrição</label>
          <input id="descricao" type="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Ex: Conta de luz" />
        </div>

        <div className="campo campo--curto">
          <label htmlFor="valor">Valor (R$)</label>
          <input id="valor" type="number" min={0} step="0.01" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="0,00" />
        </div>

        <div className="campo campo--curto">
          <label htmlFor="tipo">Tipo</label>
          <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoTransacao)}>
            <option value="Despesa">Despesa</option>
            <option value="Receita" disabled={menorDeIdadeSelecionado}>Receita</option>
          </select>
          {menorDeIdadeSelecionado && <span className="dica">Menor de idade: só despesas.</span>}
        </div>

        <button type="submit" className="botao botao--primario" disabled={carregando}>
          {carregando && <span className="spinner"></span>}
          {carregando ? "Salvando..." : "Cadastrar transação"}
        </button>
      </form>

      {erro && <Aviso tipo="erro" mensagem={erro} onFechar={() => setErro(null)} />}

      <div className="tabela-wrapper">
        <table className="tabela">
          <thead>
            <tr><th>Descrição</th><th>Pessoa</th><th>Tipo</th><th>Valor</th></tr>
          </thead>
          <tbody>
            {carregandoLista && [1, 2, 3].map((i) => (
              <tr key={i}>
                <td><div className="skeleton" style={{ width: "70%" }}></div></td>
                <td><div className="skeleton" style={{ width: "50%" }}></div></td>
                <td><div className="skeleton" style={{ width: "40%" }}></div></td>
                <td><div className="skeleton" style={{ width: "50%" }}></div></td>
              </tr>
            ))}
            {!carregandoLista && transacoes.length === 0 && (
              <tr><td colSpan={4} className="tabela__vazio">Nenhuma transação cadastrada ainda.</td></tr>
            )}
            {!carregandoLista && transacoes.map((transacao) => (
              <tr key={transacao.id} className={`linha-transacao--${transacao.tipo.toLowerCase()}`}>
                <td>{transacao.descricao}</td>
                <td>{transacao.pessoaNome}</td>
                <td><span className={`etiqueta etiqueta--${transacao.tipo.toLowerCase()}`}>{transacao.tipo}</span></td>
                <td className="valor-monetario">{formatarMoeda(transacao.valor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}