import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../../../shared/services/api";
import { registerSuccessfulLoginForJwt } from "../service/authenticationService";

export default function AuthenticationForm() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [perfilSimulado, setPerfilSimulado] = useState("MAE"); // Fallback caso o DTO ainda não retorne o perfil
  const navigate = useNavigate();

  async function entrar(e) {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email: email,
        senha: senha,
      });

      const token = response.data.token || response.data;
      const expiration = response.data.tokenExpiresIn || null;
      const perfil = response.data.perfil || perfilSimulado;

      registerSuccessfulLoginForJwt(token, expiration, perfil, email);
      toast.success("Login realizado com sucesso!");

      if (perfil === "ADMIN") {
        navigate("/admin");
      } else if (perfil === "PROFISSIONAL") {
        navigate("/painel-profissional");
      } else {
        navigate("/area-mae");
      }
    } catch (erro) {
      console.error(erro);
      toast.error("E-mail ou senha inválidos.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F6] px-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-sm border border-[#EBE5E5] rounded-2xl p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold text-2xl mb-3">
              ♥
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Bem<span className="text-[#844A59]">Vi</span>
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Rede de acolhimento e especialistas para mães atípicas
            </p>
          </div>

          <div className="divider" />

          <form onSubmit={entrar} className="space-y-4">
            <fieldset className="fieldset w-full">
              <label className="fieldset-legend" htmlFor="email">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                placeholder="Digite seu e-mail"
                className="input input-bordered w-full bg-[#FAF7F6]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </fieldset>

            <fieldset className="fieldset w-full">
              <label className="fieldset-legend" htmlFor="senha">
                Senha
              </label>
              <input
                type="password"
                id="senha"
                placeholder="Digite sua senha"
                className="input input-bordered w-full bg-[#FAF7F6]"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </fieldset>

            {/* Seletor rápido caso o LoginResponseDTO retorne apenas o token */}
            <fieldset className="fieldset w-full">
              <label className="fieldset-legend text-xs text-gray-500">
                Entrar como (caso a API retorne só o token)
              </label>
              <select
                value={perfilSimulado}
                onChange={(e) => setPerfilSimulado(e.target.value)}
                className="select select-bordered select-sm w-full bg-[#FAF7F6]"
              >
                <option value="MAE">Mãe Cuidadora</option>
                <option value="PROFISSIONAL">
                  Profissional / Especialista
                </option>
                <option value="ADMIN">Administrador(a)</option>
              </select>
            </fieldset>

            <div className="flex justify-between items-center text-xs pt-1">
              <Link to="/" className="text-gray-500 hover:underline">
                ← Voltar ao início
              </Link>
              <Link
                to="/mae-form"
                className="text-[#844A59] font-semibold hover:underline"
              >
                Criar conta gratuita
              </Link>
            </div>

            <button
              type="submit"
              className="btn bg-[#844A59] hover:bg-[#6e3d4a] border-none w-full text-white mt-2"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
