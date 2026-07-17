import { apiClient } from "./client";
import type { Transacao, TransacaoCreateInput } from "../types";

export const transacoesApi = {
  listar: () => apiClient.get<Transacao[]>("/transacoes"),
  criar: (dados: TransacaoCreateInput) => apiClient.post<Transacao>("/transacoes", dados)
};