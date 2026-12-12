import { api } from "../../../shared/services/api";

export const MAPPING_CONTROLLER_PROFISSIONAL = "/api/profissionais";

export async function buscarPorCondicao(condicaoId) {
  const response = await api.get(
    `${MAPPING_CONTROLLER_PROFISSIONAL}/condicao/${condicaoId}`,
  );
  return response.data;
}

export async function buscarCompativeisComFilho(filhoId) {
  const response = await api.get(
    `${MAPPING_CONTROLLER_PROFISSIONAL}/compativeis-filho/${filhoId}`,
  );
  return response.data;
}
