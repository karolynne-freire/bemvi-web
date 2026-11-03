export function DestaquesComunidade() {
  const relatos = [
    {
      texto: "Ter um lugar onde não preciso de justificar o comportamento do meu filho em crises trouxe-me o alívio que procurava há meses.",
      autora: "Mãe atípica",
      tag: "Partilha anónima",
      tempo: "Há 2 dias",
    },
    {
      texto: "Encontrei uma terapeuta ocupacional indicada por outra mãe aqui que transformou o desenvolvimento sensorial da Maria.",
      autora: "Carla S.",
      tag: "Indicação clínica",
      tempo: "Há 4 dias",
    },
  ];

  return (
    <section className="py-16 px-6 bg-[#FAF7F6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#844A59] bg-[#844A59]/10 px-3 py-1 rounded-full">
              Espaço de partilha
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Histórias e apoio mútuo
            </h2>
          </div>
          <a
            href="/comunidade"
            className="text-sm font-semibold text-[#844A59] hover:text-[#6e3d4a] flex items-center gap-1.5 transition-colors"
          >
            Ver todas as partilhas
            <span>→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatos.map((r, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl bg-white border border-[#EBE5E5] flex flex-col justify-between shadow-xs"
            >
              <p className="text-gray-700 italic text-base leading-relaxed mb-6">
                "{r.texto}"
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-4">
                <span className="font-medium text-gray-800">{r.autora}</span>
                <div className="flex items-center gap-3">
                  <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full">
                    {r.tag}
                  </span>
                  <span>{r.tempo}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}