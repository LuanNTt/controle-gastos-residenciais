import { apiClient } from "./client";
import type { TotaisGerais } from "../types";

export const totaisApi = {
  obter: () => apiClient.get<TotaisGerais>("/totais")
};