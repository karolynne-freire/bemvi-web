import { useState } from "react";

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 py-3">
      {/* Container principal flutuante estilo pill/glass */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl bg-white/80 dark:bg-base-100/80 backdrop-blur-md border border-base-200/60 shadow-sm transition-all duration-200">
        
        {/* 1. Logotipo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-base-content">
            Bem<span className="text-[#844A59]">Vi</span>
          </span>
        </a>

        {/* 2. Links Centrais (Desktop) */}
        <div className="hidden md:flex items-center gap-1 font-medium text-sm text-base-content/75">
          <a
            href="/"
            className="px-4 py-2 rounded-lg hover:text-[#844A59] hover:bg-[#844A59]/5 transition-colors"
          >
            Início
          </a>
          <a
            href="/profissionais"
            className="px-4 py-2 rounded-lg hover:text-[#844A59] hover:bg-[#844A59]/5 transition-colors"
          >
            Especialistas
          </a>
          <a
            href="/comunidade"
            className="px-4 py-2 rounded-lg hover:text-[#844A59] hover:bg-[#844A59]/5 transition-colors"
          >
            Comunidade
          </a>
          <a
            href="/sobre"
            className="px-4 py-2 rounded-lg hover:text-[#844A59] hover:bg-[#844A59]/5 transition-colors"
          >
            Sobre Nós
          </a>
        </div>

        {/* 3. Ações Direita (Entrar / Cadastrar) */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/login"
            className="text-sm font-semibold text-base-content/80 hover:text-base-content px-3 py-2 transition-colors"
          >
            Entrar
          </a>
          <a
            href="/cadastro"
            className="px-4 py-2 text-sm font-semibold text-white bg-[#844A59] hover:bg-[#6e3d4a] rounded-xl shadow-sm transition-colors duration-150"
          >
            Criar conta
          </a>
        </div>

        {/* 4. Gatilho Menu Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="md:hidden p-2 rounded-lg text-base-content/80 hover:bg-base-200 transition-colors"
          aria-label="Alternar navegação"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* 5. Gaveta / Dropdown Mobile */}
      {isOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-white dark:bg-base-100 border border-base-200 shadow-xl flex flex-col gap-2">
          <a
            href="/"
            onClick={() => setIsOpen(false)}
            className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-base-200 transition-colors"
          >
            Início
          </a>
          <a
            href="/profissionais"
            onClick={() => setIsOpen(false)}
            className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-base-200 transition-colors"
          >
            Especialistas
          </a>
          <a
            href="/comunidade"
            onClick={() => setIsOpen(false)}
            className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-base-200 transition-colors"
          >
            Comunidade
          </a>
          <a
            href="/sobre"
            onClick={() => setIsOpen(false)}
            className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-base-200 transition-colors"
          >
            Sobre Nós
          </a>

          <div className="pt-3 mt-1 border-t border-base-200 flex flex-col gap-2">
            <a
              href="/login"
              className="w-full text-center py-2 text-sm font-semibold text-base-content/80 rounded-lg hover:bg-base-200"
            >
              Entrar
            </a>
            <a
              href="/cadastro"
              className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#844A59] hover:bg-[#6e3d4a] rounded-xl shadow-sm"
            >
              Criar conta
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
