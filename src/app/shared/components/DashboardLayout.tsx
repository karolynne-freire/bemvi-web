import { useState } from "react";

interface Especialista {
  id: string;
  nome: string;
  profissao: string;
  registro: string;
  cidade: string;
  modalidade: string;
  avaliacao: number;
  avaliacoesQtd: number;
  contatoWhatsapp: string;
  areas: string[];
}

const profissionaisExemplo: Especialista[] = [
  {
    id: "1",
    nome: "Dra. Ana Paula Silveira",
    profissao: "Terapeuta Ocupacional",
    registro: "CREFITO 12345-TO",
    cidade: "Recife, PE",
    modalidade: "Presencial e Online",
    avaliacao: 5.0,
    avaliacoesQtd: 14,
    contatoWhatsapp: "81999999999",
    areas: ["Integração Sensorial", "TEA", "Rotinas Diárias"],
  },
  {
    id: "2",
    nome: "Juliana Santos",
    profissao: "Fonoaudióloga Infantil",
    registro: "CRFa 67890-PE",
    cidade: "Jaboatão dos Guararapes, PE",
    modalidade: "Presencial",
    avaliacao: 4.9,
    avaliacoesQtd: 9,
    contatoWhatsapp: "81988888888",
    areas: ["Comunicação Alternativa (PECS)", "Atraso de Fala", "Apraxia"],
  },
];

export default function DashboardBemVi() {
  const [secaoAtiva, setSecaoAtiva] = useState<"profissionais" | "comunidade" | "salvos">("profissionais");
  const [filtroArea, setFiltroArea] = useState("Todas");

  return (
    <div className="min-h-screen bg-[#FAF7F6] flex flex-col md:flex-row">
      
      {/* 1. Barra Lateral de Navegação Interna */}
      <aside className="w-full md:w-64 bg-white border-r border-[#EBE5E5] p-6 flex flex-col justify-between">
        <div className="space-y-8">
          {/* Identidade */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold">
              ♥
            </div>
            <span className="text-xl font-bold text-gray-900">
              Bem<span className="text-[#844A59]">Vi</span>
            </span>
          </div>

          {/* Perfil Rápido do Utilizador */}
          <div className="p-3 bg-[#FAF7F6] rounded-xl flex items-center gap-3 border border-[#EBE5E5]">
            <div className="w-10 h-10 rounded-full bg-[#844A59] text-white flex items-center justify-center font-semibold text-sm">
              KF
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-gray-900 truncate">Karolynne Freire</p>
              <p className="text-xs text-gray-500 truncate">Mãe atípica • Recife</p>
            </div>
          </div>

          {/* Menus Principais */}
          <nav className="space-y-1">
            <button
              onClick={() => setSecaoAtiva("profissionais")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                secaoAtiva === "profissionais"
                  ? "bg-[#844A59] text-white shadow-xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>🩺</span>
              Especialistas Validados
            </button>

            <button
              onClick={() => setSecaoAtiva("comunidade")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                secaoAtiva === "comunidade"
                  ? "bg-[#844A59] text-white shadow-xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>💬</span>
              Espaço de Partilha
            </button>

            <button
              onClick={() => setSecaoAtiva("salvos")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                secaoAtiva === "salvos"
                  ? "bg-[#844A59] text-white shadow-xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>🔖</span>
              Guardados & Apoio
            </button>
          </nav>
        </div>

        {/* Rodapé da Sidebar */}
        <div className="pt-6 border-t border-gray-100">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Terminar sessão
          </a>
        </div>
      </aside>

      {/* 2. Conteúdo Principal */}
      <main className="flex-1 p-6 sm:p-10 max-w-6xl">
        
        {/* Cabeçalho de Boas-Vindas */}
        <header className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Olá, Karolynne 👋
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Este é o teu refúgio seguro. Explora contactos validados e partilhas acolhedoras.
          </p>
        </header>

        {/* Secção Activa: Diretório de Profissionais */}
        {secaoAtiva === "profissionais" && (
          <div className="space-y-6">
            {/* Barra de Filtros Internos */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#EBE5E5]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filtrar por:</span>
                {["Todas", "Fonoaudiologia", "Terapia Ocupacional", "Psicologia"].map((area) => (
                  <button
                    key={area}
                    onClick={() => setFiltroArea(area)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                      filtroArea === area
                        ? "bg-[#844A59]/10 text-[#844A59] border border-[#844A59]/20"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
              <span className="text-xs text-gray-400">
                {profissionaisExemplo.length} profissionais disponíveis
              </span>
            </div>

            {/* Lista dos Cartões com Dados Protegidos Revelados */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profissionaisExemplo.map((prof) => (
                <div
                  key={prof.id}
                  className="bg-white border border-[#EBE5E5] rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    {/* Topo do Cartão */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold text-base">
                          {prof.nome.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{prof.nome}</h3>
                          <p className="text-xs text-[#844A59] font-medium">{prof.profissao}</p>
                          <p className="text-[11px] text-gray-400">{prof.registro}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg text-amber-700 text-xs font-semibold">
                        ★ {prof.avaliacao.toFixed(1)}
                        <span className="text-[10px] text-gray-400 font-normal">({prof.avaliacoesQtd})</span>
                      </div>
                    </div>

                    {/* Localização e Formato */}
                    <div className="flex flex-wrap gap-2 text-xs text-gray-600 mb-4">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-md">📍 {prof.cidade}</span>
                      <span className="bg-gray-100 px-2.5 py-1 rounded-md">💻 {prof.modalidade}</span>
                    </div>

                    {/* Tags de Atuação */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {prof.areas.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] bg-[#844A59]/5 text-[#844A59] px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Ações Seguras de Contacto */}
                  <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                    <a
                      href={`https://wa.me/55${prof.contatoWhatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 px-3 text-xs font-semibold bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366]/20 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>💬</span>
                      Contactar via WhatsApp
                    </a>
                    <button
                      className="py-2 px-3 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                      title="Guardar contacto"
                    >
                      Guardar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Secção Activa: Espaço Comunitário */}
        {secaoAtiva === "comunidade" && (
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#844A59]/10 text-[#844A59] flex items-center justify-center mx-auto text-xl">
              ✍️
            </div>
            <h3 className="text-lg font-bold text-gray-900">Feed de Acolhimento Comunitário</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Partilha relatos de forma anónima ou identificada, pede recomendações e apoia outras mães da rede.
            </p>
            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-[#844A59] hover:bg-[#6e3d4a] rounded-xl transition-colors shadow-xs">
              Criar Nova Partilha
            </button>
          </div>
        )}
      </main>
    </div>
  );
}