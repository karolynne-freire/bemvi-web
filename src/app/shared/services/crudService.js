import { api } from "./api";

export async function listar(mappingController) {
  const response = await api.get(mappingController);
  return response.data;
}

export async function buscarPorId(mappingController, id) {
  const response = await api.get(`${mappingController}/${id}`);
  return response.data;
}

export async function cadastrar(mappingController, obj) {
  const response = await api.post(mappingController, obj);
  return response.data;
}

export async function atualizar(mappingController, obj) {
  const response = await api.put(mappingController, obj);
  return response.data;
}

export async function atualizarPorId(mappingController, id, obj) {
  const response = await api.put(`${mappingController}/${id}`, obj);
  return response.data;
}

export async function remover(mappingController, id) {
  await api.delete(`${mappingController}/${id}`);
}
