import type { ApiErro } from "../types";

export const API_BASE_URL = "http://localhost:5260/api";

export class ApiError extends Error {}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  if (!response.ok) {
    let mensagem = `Erro ao comunicar com a API (status ${response.status}).`;
    try {
      const corpo = (await response.json()) as ApiErro;
      if (corpo?.message) {
        mensagem = corpo.message;
      }
    } catch {
      // sem corpo JSON
    }
    throw new ApiError(mensagem);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path, { method: "GET" }),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  delete: (path: string) => request<void>(path, { method: "DELETE" })
};