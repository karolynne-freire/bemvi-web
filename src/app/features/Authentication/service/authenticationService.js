import { api } from "../../../shared/services/api";

export const TOKEN_SESSION_ATTRIBUTE_NAME = "token";
export const EXPIRATION_SESSION_ATTRIBUTE_NAME = "expiration";
export const PERFIL_SESSION_ATTRIBUTE_NAME = "perfil";
export const EMAIL_SESSION_ATTRIBUTE_NAME = "userEmail";

export const registerSuccessfulLoginForJwt = (
  token,
  expiration,
  perfil = "MAE",
  email = "",
) => {
  localStorage.setItem(TOKEN_SESSION_ATTRIBUTE_NAME, token);
  localStorage.setItem(PERFIL_SESSION_ATTRIBUTE_NAME, perfil);
  if (email) localStorage.setItem(EMAIL_SESSION_ATTRIBUTE_NAME, email);
  if (expiration)
    localStorage.setItem(EXPIRATION_SESSION_ATTRIBUTE_NAME, expiration);
  setupAxiosInterceptors();
};

export const setupAxiosInterceptors = () => {
  const token = localStorage.getItem(TOKEN_SESSION_ATTRIBUTE_NAME);
  if (token && isUserLoggedIn()) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export const logout = () => {
  localStorage.clear();
  delete api.defaults.headers.common["Authorization"];
};

export const getPerfilUsuario = () => {
  return localStorage.getItem(PERFIL_SESSION_ATTRIBUTE_NAME) || "MAE";
};

export const isTokenExpired = () => {
  const exp = localStorage.getItem(EXPIRATION_SESSION_ATTRIBUTE_NAME);
  if (!exp) return false;
  return new Date() > new Date(exp);
};

export const isUserLoggedIn = () => {
  const token = localStorage.getItem(TOKEN_SESSION_ATTRIBUTE_NAME);
  if (!token) return false;
  return !isTokenExpired();
};

export const registrarContaUsuario = async ({
  email,
  senha,
  perfil = "ROLE_MAE_CUIDADORA",
}) => {
  const response = await api.post("/auth/register", {
    email,
    senha,
    perfil,
  });
  return response.data;
};