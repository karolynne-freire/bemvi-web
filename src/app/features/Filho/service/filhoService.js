import axios from "axios";
export const MAPPING_CONTROLLER_FILHO = "api/filho";

export async function listarFilhosPorMae(idMae) {
  const response = await axios.get(`http://localhost:8080/${MAPPING_CONTROLLER_FILHO}/mae/${idMae}`);
  return response.data;
}