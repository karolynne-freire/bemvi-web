import { Link } from "react-router-dom";
import Banner from "../../../shared/components/Banner";
import { ComoFunciona } from "../../../shared/components/ComoFunciona";
import { DestaquesComunidade } from "../../../shared/components/DestaquesComunidade";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import TestimonialCard from "../../../shared/components/TestimonialCard";
import {
  getPerfilUsuario,
  isUserLoggedIn,
} from "../../Authentication/service/authenticationService";

export default function Home() {
  const logado = isUserLoggedIn();
  const perfil = getPerfilUsuario();

  const rotaDestino =
    perfil === "ADMIN"
      ? "/admin"
      : perfil === "PROFISSIONAL"
        ? "/painel-profissional"
        : "/area-mae";

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col font-sans">
      <Menu />
      <Banner />

      <main className="flex-1">
        {/* Seção de Depoimentos */}
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Especialistas prontos para acolher
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Conecte-se com quem tem experiência em desenvolvimento atípico
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <TestimonialCard
              name="Ana Paula"
              role="Mãe atípica"
              rating={5}
              comment="Finalmente encontrei profissionais que acolhem minha família e entendem nossas necessidades."
            />

            <TestimonialCard
              name="Juliana Santos"
              role="Mãe de criança autista"
              rating={5}
              comment="A experiência de outras mães me ajudou muito a encontrar uma profissional de confiança."
            />
          </div>
        </section>

        <ComoFunciona />
        <DestaquesComunidade />

        {/* Chamada final conectada ao Login / Cadastro */}
        <section className="mx-auto max-w-4xl px-4 py-12">
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-8 text-center shadow-xs space-y-4">
            <span className="text-[11px] font-semibold bg-[#844A59]/10 text-[#844A59] px-3 py-1 rounded-full">
              Espaço Protegido e Colaborativo
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              Faça parte da rede BemVi
            </h3>
            <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
              Encontre especialistas recomendados por outras mães, avalie
              atendimentos e partilhe sua jornada com acolhimento e segurança.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {logado ? (
                <Link
                  to={rotaDestino}
                  className="btn bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl px-6"
                >
                  Acessar minha área
                </Link>
              ) : (
                <>
                  <Link
                    to="/mae-form"
                    className="btn bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl px-6"
                  >
                    Criar minha conta
                  </Link>
                  <Link
                    to="/login"
                    className="btn btn-outline border-[#844A59] text-[#844A59] hover:bg-[#844A59] hover:text-white rounded-xl px-6"
                  >
                    Já tenho conta (Entrar)
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
