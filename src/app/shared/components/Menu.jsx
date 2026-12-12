import { Link, useNavigate } from "react-router-dom";
import {
  getPerfilUsuario,
  isUserLoggedIn,
  logout,
} from "../../features/authentication/service/authenticationService";

export default function Menu() {
  const navigate = useNavigate();
  const logado = isUserLoggedIn();
  const perfil = getPerfilUsuario();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EBE5E5] px-4 sm:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo BemVi */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold text-base">
            ♥
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Bem<span className="text-[#844A59]">Vi</span>
          </span>
        </Link>

        {/* Navegação */}
        <nav className="flex items-center gap-3 sm:gap-5 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-[#844A59] transition-colors">
            Início
          </Link>

          {!logado && (
            <div className="flex items-center gap-2">
              <Link
                to="/mae-form"
                className="btn btn-sm btn-ghost text-[#844A59] hover:bg-[#844A59]/10 rounded-xl"
              >
                Cadastrar
              </Link>
              <Link
                to="/login"
                className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl px-4"
              >
                Entrar
              </Link>
            </div>
          )}

          {logado && perfil === "MAE" && (
            <>
              <Link
                to="/area-mae"
                className="hover:text-[#844A59] transition-colors"
              >
                Especialistas & Comunidade
              </Link>
              <Link
                to="/filho"
                className="hover:text-[#844A59] transition-colors"
              >
                Meus Filhos
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-xs btn-outline border-[#844A59] text-[#844A59] hover:bg-[#844A59] hover:text-white"
              >
                Sair
              </button>
            </>
          )}

          {logado && perfil === "PROFISSIONAL" && (
            <>
              <Link
                to="/painel-profissional"
                className="hover:text-[#844A59] transition-colors"
              >
                Minhas Avaliações
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-xs btn-outline border-[#844A59] text-[#844A59] hover:bg-[#844A59] hover:text-white"
              >
                Sair
              </button>
            </>
          )}

          {logado && perfil === "ADMIN" && (
            <>
              <Link
                to="/admin"
                className="hover:text-[#844A59] transition-colors"
              >
                Painel Admin
              </Link>
              <Link
                to="/profissional-admin"
                className="hover:text-[#844A59] transition-colors"
              >
                Profissionais
              </Link>
              <Link
                to="/mae"
                className="hover:text-[#844A59] transition-colors"
              >
                Mães
              </Link>
              <Link
                to="/filho"
                className="hover:text-[#844A59] transition-colors"
              >
                Filhos
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-xs btn-outline border-[#844A59] text-[#844A59] hover:bg-[#844A59] hover:text-white"
              >
                Sair
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
