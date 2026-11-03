export default function Footer() {
    return (
        <footer className="border-t border-[#EBE5E5] bg-white text-gray-600 pt-14 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold">
              ♥
            </div>
            <span className="text-xl font-bold text-gray-900">
              Bem<span className="text-[#844A59]">Vi</span>
            </span>
          </div>
          <p className="text-sm text-gray-500 max-w-sm leading-relaxed mb-4">
            Uma rede dedicada ao acolhimento de mães e famílias de crianças atípicas, promovendo partilha segura e ligação a profissionais especializados.
          </p>
          <p className="text-xs text-gray-400">
            Aviso: O BemVi é uma plataforma comunitária de apoio e não substitui consultas, intervenções ou diagnósticos médicos formais.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 text-sm mb-4">Navegação</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="/" className="hover:text-[#844A59] transition-colors">Início</a></li>
            <li><a href="/profissionais" className="hover:text-[#844A59] transition-colors">Especialistas</a></li>
            <li><a href="/comunidade" className="hover:text-[#844A59] transition-colors">Rede de Apoio</a></li>
            <li><a href="/sobre" className="hover:text-[#844A59] transition-colors">Sobre o Projeto</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 text-sm mb-4">Para Profissionais</h4>
          <p className="text-sm text-gray-500 mb-4">
            Atua na área da neurodivergência e deseja fazer parte da rede?
          </p>
          <a
            href="/cadastro-profissional"
            className="inline-block px-4 py-2 text-xs font-semibold text-[#844A59] bg-[#844A59]/10 hover:bg-[#844A59]/20 rounded-lg transition-colors"
          >
            Cadastrar Perfil
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-3">
        <p>© {new Date().getFullYear()} BemVi. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <a href="/termos" className="hover:underline">Termos de Uso</a>
          <a href="/privacidade" className="hover:underline">Privacidade</a>
        </div>
      </div>
    </footer>
    );
}