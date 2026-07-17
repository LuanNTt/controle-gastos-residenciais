import { apiClient } from "./client";
import type { Pessoa, PessoaCreateInput } from "../types";

export const pessoasApi = {
  listar: () => apiClient.get<Pessoa[]>("/pessoas"),
  criar: (dados: PessoaCreateInput) => apiClient.post<Pessoa>("/pessoas", dados),
  deletar: (id: string) => apiClient.delete(`/pessoas/${id}`)
};