import { api } from "../../../shared/services/api";

export const MAPPING_CONTROLLER_FILHO = "/api/filhos";

export async function listarFilhosPorMae(idMae) {
  const response = await api.get(`${MAPPING_CONTROLLER_FILHO}/mae/${idMae}`);
  return response.data;
}