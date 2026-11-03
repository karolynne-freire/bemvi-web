export function ComoFunciona() {
  const passos = [
    {
      numero: "01",
      titulo: "Encontre apoio e partilha",
      descricao: "Aceda a uma rede comunitária segura onde mães compreendem a sua rotina sem julgamentos.",
      icone: (
        <svg className="w-6 h-6 text-[#844A59]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      numero: "02",
      titulo: "Especialistas validados",
      descricao: "Localize terapeutas, fonoaudiólogos e psicólogos com experiência prática em neurodivergência.",
      icone: (
        <svg className="w-6 h-6 text-[#844A59]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      numero: "03",
      titulo: "Avaliações com empatia",
      descricao: "Consulte relatos transparentes de outras famílias sobre o atendimento prestado por cada profissional.",
      icone: (
        <svg className="w-6 h-6 text-[#844A59]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#844A59] bg-[#844A59]/10 px-3 py-1 rounded-full">
          Jornada simplificada
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
          Como o BemVi apoia a sua caminhada
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {passos.map((passo, idx) => (
          <div
            key={idx}
            className="p-8 rounded-2xl bg-white border border-[#EBE5E5] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#844A59]/10 flex items-center justify-center">
                  {passo.icone}
                </div>
                <span className="text-3xl font-extrabold text-[#844A59]/20">
                  {passo.numero}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {passo.titulo}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {passo.descricao}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}