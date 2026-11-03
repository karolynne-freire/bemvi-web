import { useState } from "react";

export default function Cliente() {
  const [abaAtiva, setAbaAtiva] = useState("profissionais");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [termoBusca, setTermoBusca] = useState("");
  
  // Modais
  const [mostrarModalPost, setMostrarModalPost] = useState(false);
  const [mostrarModalIndicar, setMostrarModalIndicar] = useState(false);
  const [profissionalSelecionado, setProfissionalSelecionado] = useState(null);

  // Estados dos formulários
  const [postAnonimo, setPostAnonimo] = useState(true);
  const [textoPost, setTextoPost] = useState("");

  // Formulário: Indicar Profissional
  const [novaIndicacao, setNovaIndicacao] = useState({
    name: "",
    specialty: "Terapia Ocupacional",
    city: "",
    attendance: "Presencial",
    experience: "",
    relatoInicial: "",
  });

  // Formulário: Avaliar Profissional Selecionado
  const [novoComentario, setNovoComentario] = useState("");
  const [novaNota, setNovaNota] = useState(5);
  const [comentarioAnonimo, setComentarioAnonimo] = useState(false);

  // Lista de Profissionais com histórico de avaliações/comentários
  const [profissionais, setProfissionais] = useState([
    {
      id: "1",
      name: "Dra. Mariana Costa",
      specialty: "Terapeuta Ocupacional",
      registration: "CREFITO 14890-TO",
      city: "Recife, PE",
      attendance: "Presencial e Online",
      rating: 5.0,
      reviews: 2,
      experience: "Integração Sensorial, TEA, Regulação Emocional",
      verified: true,
      comentarios: [
        {
          id: "c1",
          autora: "Mãe do Theo (4 anos)",
          nota: 5,
          data: "Há 1 semana",
          texto: "Excelente profissional! Meu filho tinha muita aversão a texturas e com 3 meses de terapia a rotina de alimentação melhorou 100%.",
        },
        {
          id: "c2",
          autora: "Camila F.",
          nota: 5,
          data: "Há 3 semanas",
          texto: "Muito paciente, me acolheu demais no momento do laudo quando eu estava completamente perdida.",
        },
      ],
    },
    {
      id: "2",
      name: "Juliana Santos",
      specialty: "Fonoaudióloga Infantil",
      registration: "CRFa 4-8921",
      city: "Jaboatão dos Guararapes, PE",
      attendance: "Presencial",
      rating: 4.9,
      reviews: 1,
      experience: "Comunicação Alternativa (PECS), Atraso de Fala, Apraxia",
      verified: false,
      comentarios: [
        {
          id: "c3",
          autora: "Mãe atípica",
          nota: 5,
          data: "Há 2 dias",
          texto: "Introduziu a prancha de comunicação alternativa de forma muito lúdica. Recomendo de olhos fechados!",
        },
      ],
    },
    {
      id: "3",
      name: "Dr. Carlos Eduardo Lima",
      specialty: "Psicólogo Comportamental",
      registration: "CRP 02/15320",
      city: "Recife, PE",
      attendance: "Online",
      rating: 5.0,
      reviews: 1,
      experience: "Terapia ABA, TDAH, Adaptação Escolar",
      verified: true,
      comentarios: [
        {
          id: "c4",
          autora: "Renata M.",
          nota: 5,
          data: "Há 1 mês",
          texto: "Atendimento online de muita qualidade, deu orientações práticas para a professora do colégio.",
        },
      ],
    },
  ]);

  // Posts da comunidade
  const [posts, setPosts] = useState([
    {
      id: "1",
      autora: "Mãe atípica",
      anonimo: true,
      tempo: "Há 2 horas",
      conteudo:
        "Hoje meu filho conseguiu ficar 15 minutos na sala de aula sem crise sensorial pela primeira vez usando o abafador de ruído. Queria só registar aqui porque sei que vocês compreendem a dimensão desta vitória!",
      curtidas: 24,
      comentarios: 6,
      apoios: 18,
    },
  ]);

  // Filtro de Busca
  const profissionaisFiltrados = profissionais.filter((prof) => {
    const busca = termoBusca.toLowerCase();
    const combinaTexto =
      prof.name.toLowerCase().includes(busca) ||
      prof.specialty.toLowerCase().includes(busca) ||
      prof.city.toLowerCase().includes(busca) ||
      prof.experience.toLowerCase().includes(busca);

    const combinaCategoria =
      categoriaSelecionada === "Todas" ||
      prof.specialty.toLowerCase().includes(categoriaSelecionada.toLowerCase());

    return combinaTexto && combinaCategoria;
  });

  // Enviar Relato no Feed
  const handleCriarPost = (e) => {
    e.preventDefault();
    if (!textoPost.trim()) return;

    const novoPost = {
      id: String(Date.now()),
      autora: postAnonimo ? "Mãe atípica" : "Karolynne Freire",
      anonimo: postAnonimo,
      tempo: "Agora mesmo",
      conteudo: textoPost,
      curtidas: 1,
      comentarios: 0,
      apoios: 1,
    };

    setPosts([novoPost, ...posts]);
    setTextoPost("");
    setMostrarModalPost(false);
  };

  // Indicar Novo Profissional
  const handleIndicarProfissional = (e) => {
    e.preventDefault();
    if (!novaIndicacao.name.trim()) return;

    const novoProf = {
      id: String(Date.now()),
      name: novaIndicacao.name,
      specialty: novaIndicacao.specialty,
      registration: "Indicado pela comunidade",
      city: novaIndicacao.city || "Recife e Região",
      attendance: novaIndicacao.attendance,
      rating: 5.0,
      reviews: 1,
      experience: novaIndicacao.experience || "Apoio ao desenvolvimento infantil",
      verified: false,
      comentarios: novaIndicacao.relatoInicial
        ? [
            {
              id: String(Date.now() + 1),
              autora: "Karolynne Freire",
              nota: 5,
              data: "Agora mesmo",
              texto: novaIndicacao.relatoInicial,
            },
          ]
        : [],
    };

    setProfissionais([novoProf, ...profissionais]);
    setNovaIndicacao({
      name: "",
      specialty: "Terapia Ocupacional",
      city: "",
      attendance: "Presencial",
      experience: "",
      relatoInicial: "",
    });
    setMostrarModalIndicar(false);
  };

  // Adicionar Avaliação/Comentário ao Profissional
  const handleEnviarAvaliacao = (e) => {
    e.preventDefault();
    if (!novoComentario.trim() || !profissionalSelecionado) return;

    const novoRelato = {
      id: String(Date.now()),
      autora: comentarioAnonimo ? "Mãe da comunidade" : "Karolynne Freire",
      nota: Number(novaNota),
      data: "Agora mesmo",
      texto: novoComentario,
    };

    const profissionaisAtualizados = profissionais.map((p) => {
      if (p.id === profissionalSelecionado.id) {
        const novosComentarios = [novoRelato, ...p.comentarios];
        const novaMedia =
          novosComentarios.reduce((acc, curr) => acc + curr.nota, 0) /
          novosComentarios.length;

        const profAtualizado = {
          ...p,
          reviews: novosComentarios.length,
          rating: Number(novaMedia.toFixed(1)),
          comentarios: novosComentarios,
        };

        setProfissionalSelecionado(profAtualizado);
        return profAtualizado;
      }
      return p;
    });

    setProfissionais(profissionaisAtualizados);
    setNovoComentario("");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col font-sans">
      
      {/* 1. TOPO DA APLICAÇÃO */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#EBE5E5] px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#844A59]/10 text-[#844A59] flex items-center justify-center font-bold text-base">
                ♥
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Bem<span className="text-[#844A59]">Vi</span>
              </span>
            </a>
            <span className="hidden sm:inline-block text-[11px] font-medium bg-[#844A59]/10 text-[#844A59] px-2.5 py-0.5 rounded-full">
              Espaço Protegido
            </span>
          </div>

          <nav className="flex items-center gap-1 bg-[#FAF7F6] p-1 rounded-xl border border-[#EBE5E5]">
            <button
              onClick={() => setAbaAtiva("profissionais")}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                abaAtiva === "profissionais"
                  ? "bg-white text-[#844A59] shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Especialistas
            </button>
            <button
              onClick={() => setAbaAtiva("feed")}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                abaAtiva === "feed"
                  ? "bg-white text-[#844A59] shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Comunidade
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-xs font-semibold text-gray-900 leading-tight">Karolynne Freire</p>
              <p className="text-[11px] text-gray-400">Recife e Região</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#844A59] text-white flex items-center justify-center text-xs font-bold ring-2 ring-[#844A59]/20">
              KF
            </div>
          </div>
        </div>
      </header>

      {/* 2. CORPO PRINCIPAL */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUNA PRINCIPAL */}
        <main className="lg:col-span-8 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Olá, Karolynne 🌿
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Rede de apoio colaborativa. Avalie profissionais e indique quem já ajudou você.
              </p>
            </div>

            <div className="flex gap-2">
              {abaAtiva === "profissionais" && (
                <button
                  onClick={() => setMostrarModalIndicar(true)}
                  className="px-4 py-2 bg-[#844A59] hover:bg-[#6e3d4a] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
                >
                  <span>+</span> Indicar Profissional
                </button>
              )}

              {abaAtiva === "feed" && (
                <button
                  onClick={() => setMostrarModalPost(true)}
                  className="px-4 py-2 bg-[#844A59] hover:bg-[#6e3d4a] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors shrink-0"
                >
                  + Desabafar ou Partilhar
                </button>
              )}
            </div>
          </div>

          {/* ABA 1: ESPECIALISTAS */}
          {abaAtiva === "profissionais" && (
            <div className="space-y-6">
              
              <div className="bg-white p-4 rounded-2xl border border-[#EBE5E5] space-y-3">
                <input
                  type="text"
                  placeholder="Pesquisar por nome, especialidade ou apoio (ex: PECS, TEA)..."
                  value={termoBusca}
                  onChange={(e) => setTermoBusca(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5] text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#844A59]"
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                    Filtro rápido:
                  </span>
                  {["Todas", "Terapia Ocupacional", "Fonoaudiologia", "Psicologia"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoriaSelecionada(cat)}
                      className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                        categoriaSelecionada === cat
                          ? "bg-[#844A59] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid dos Cards Adaptados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profissionaisFiltrados.map((prof) => {
                  const initials = (prof.name || "")
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase();

                  return (
                    <article
                      key={prof.id}
                      className="
                        group relative
                        overflow-hidden
                        rounded-2xl
                        border border-base-300
                        bg-base-100
                        p-5
                        shadow-sm
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:shadow-md
                        hover:border-primary/40
                        flex flex-col justify-between
                      "
                    >
                      <div className="absolute top-0 left-0 h-1 w-full bg-[#844A59]" />

                      <div>
                        <div className="flex justify-between items-center mb-4">
                          {prof.verified ? (
                            <span className="badge badge-success badge-outline gap-1 text-xs">
                              <span>✓</span> Verificado
                            </span>
                          ) : (
                            <span className="badge badge-ghost text-xs text-base-content/60">
                              Indicado por mãe
                            </span>
                          )}

                          <button
                            type="button"
                            aria-label="Adicionar aos favoritos"
                            className="btn btn-ghost btn-circle btn-sm text-base-content/60 hover:text-primary transition-colors"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                            </svg>
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="
                            flex h-14 w-14 shrink-0
                            items-center justify-center
                            rounded-2xl
                            bg-[#844A59]/10
                            text-[#844A59]
                            text-lg font-bold
                          ">
                            {initials}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-bold text-base-content text-base leading-tight truncate">
                              {prof.name}
                            </h3>

                            <p className="mt-0.5 text-xs text-[#844A59] font-medium truncate">
                              {prof.specialty}
                            </p>

                            <div className="mt-1 flex items-center gap-1 text-xs">
                              <span className="text-amber-400">★</span>
                              <strong className="text-base-content">
                                {Number(prof.rating || 0).toFixed(1)}
                              </strong>
                              <span className="text-base-content/50">
                                ({prof.reviews || 0} {prof.reviews === 1 ? "avaliação" : "avaliações"})
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="divider my-3" />

                        <div className="space-y-2.5">
                          {prof.registration && (
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-primary text-sm">🎓</span>
                              <div>
                                <p className="text-base-content/50 text-[11px]">Registro profissional</p>
                                <p className="text-base-content font-medium">{prof.registration}</p>
                              </div>
                            </div>
                          )}

                          {prof.city && (
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-primary text-sm">📍</span>
                              <div>
                                <p className="text-base-content/50 text-[11px]">Localização</p>
                                <p className="text-base-content font-medium">{prof.city}</p>
                              </div>
                            </div>
                          )}

                          {prof.experience && (
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-primary text-sm">💜</span>
                              <div>
                                <p className="text-base-content/50 text-[11px]">Área de atuação</p>
                                <p className="text-base-content font-medium">{prof.experience}</p>
                              </div>
                            </div>
                          )}

                          {prof.attendance && (
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-primary text-sm">💻</span>
                              <div>
                                <p className="text-base-content/50 text-[11px]">Modalidade</p>
                                <p className="text-base-content font-medium">{prof.attendance}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 pt-3 border-t border-base-200">
                        <button
                          type="button"
                          className="btn btn-primary w-full text-white"
                          onClick={() => setProfissionalSelecionado(prof)}
                        >
                          Ver perfil e avaliações ({prof.comentarios?.length || 0})
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ABA 2: FEED */}
          {abaAtiva === "feed" && (
            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-[#EBE5E5] rounded-2xl p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold">
                        {post.anonimo ? "👤" : post.autora[0]}
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-800">
                          {post.autora}
                        </span>
                        {post.anonimo && (
                          <span className="ml-2 text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                            Identidade protegida
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-400">{post.tempo}</span>
                  </div>

                  <p className="text-sm text-gray-700 leading-relaxed">
                    {post.conteudo}
                  </p>

                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                    <button className="flex items-center gap-1.5 hover:text-[#844A59] transition-colors">
                      <span>🤍</span> {post.apoios} Acolhimentos
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-[#844A59] transition-colors">
                      <span>💬</span> {post.comentarios} Comentários
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>

        {/* COLUNA LATERAL */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] shadow-xs">
            <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <span>💡</span> Conhece um bom especialista?
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Compartilhe terapeutas que foram empáticos com seu filho e ajude outras mães que estão no início do diagnóstico.
            </p>
            <button
              onClick={() => setMostrarModalIndicar(true)}
              className="w-full py-2 bg-[#844A59]/10 text-[#844A59] hover:bg-[#844A59]/20 font-semibold text-xs rounded-xl transition-colors"
            >
              Indicar Terapeuta / Médico
            </button>
          </div>

          <div className="bg-[#844A59]/5 border border-[#844A59]/15 p-5 rounded-2xl">
            <h3 className="font-bold text-[#844A59] text-xs uppercase tracking-wider mb-2">
              Avaliações Responsáveis
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Conte sobre a empatia, pontualidade e acolhimento com a criança. O BemVi valoriza relatos construtivos e humanos.
            </p>
          </div>
        </aside>
      </div>

      {/* 3. MODAL: DETALHES DO PROFISSIONAL + AVALIAÇÕES */}
      {profissionalSelecionado && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#EBE5E5] overflow-hidden">
            
            {/* Topo do Modal */}
            <div className="p-6 border-b border-gray-100 flex items-start justify-between">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{profissionalSelecionado.name}</h3>
                <p className="text-xs text-[#844A59] font-medium">{profissionalSelecionado.specialty}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-amber-400 text-xs">★</span>
                  <span className="text-xs font-bold text-gray-800">{profissionalSelecionado.rating.toFixed(1)}</span>
                  <span className="text-xs text-gray-400">({profissionalSelecionado.reviews} avaliações da rede)</span>
                </div>
              </div>
              <button
                onClick={() => setProfissionalSelecionado(null)}
                className="btn btn-ghost btn-circle btn-sm text-gray-400"
              >
                ✕
              </button>
            </div>

            {/* Conteúdo rolável */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Formulário: Deixar Avaliação */}
              <div className="p-4 bg-[#FAF7F6] rounded-xl border border-[#EBE5E5] space-y-3">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                  Já se consultou com este profissional? Avalie:
                </h4>

                <form onSubmit={handleEnviarAvaliacao} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-600">Sua nota:</span>
                    <select
                      value={novaNota}
                      onChange={(e) => setNovaNota(e.target.value)}
                      className="select select-bordered select-xs"
                    >
                      <option value="5">★ 5 estrelas (Excelente)</option>
                      <option value="4">★ 4 estrelas (Muito bom)</option>
                      <option value="3">★ 3 estrelas (Regular)</option>
                      <option value="2">★ 2 estrelas (Ruim)</option>
                      <option value="1">★ 1 estrela (Não recomendo)</option>
                    </select>
                  </div>

                  <textarea
                    rows={2}
                    required
                    value={novoComentario}
                    onChange={(e) => setNovoComentario(e.target.value)}
                    placeholder="Conte como foi o acolhimento, adaptação da criança e atendimento..."
                    className="w-full p-2.5 text-xs bg-white border border-[#EBE5E5] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#844A59] resize-none"
                  />

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                      <input
                        type="checkbox"
                        checked={comentarioAnonimo}
                        onChange={(e) => setComentarioAnonimo(e.target.checked)}
                        className="accent-[#844A59] w-3.5 h-3.5"
                      />
                      Avaliar de forma anônima
                    </label>

                    <button
                      type="submit"
                      className="px-3.5 py-1.5 bg-[#844A59] hover:bg-[#6e3d4a] text-white text-xs font-semibold rounded-lg transition-colors"
                    >
                      Publicar avaliação
                    </button>
                  </div>
                </form>
              </div>

              {/* Lista de Comentários / Relatos */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3">
                  Relatos de outras mães ({profissionalSelecionado.comentarios?.length || 0})
                </h4>

                {(!profissionalSelecionado.comentarios || profissionalSelecionado.comentarios.length === 0) ? (
                  <p className="text-xs text-gray-400 italic">Ainda não há avaliações para este perfil. Seja a primeira a avaliar!</p>
                ) : (
                  <div className="space-y-3">
                    {profissionalSelecionado.comentarios.map((c) => (
                      <div key={c.id} className="p-3.5 bg-white border border-gray-100 rounded-xl shadow-xs">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-gray-800">{c.autora}</span>
                            <span className="text-amber-500 text-xs font-bold">★ {c.nota}</span>
                          </div>
                          <span className="text-[11px] text-gray-400">{c.data}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{c.texto}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL: INDICAR PROFISSIONAL */}
      {mostrarModalIndicar && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#EBE5E5]">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-bold text-gray-900 text-base">Indicar um Profissional</h3>
                <p className="text-xs text-gray-500">Ajude outras mães compartilhando especialistas que você recomenda.</p>
              </div>
              <button
                onClick={() => setMostrarModalIndicar(false)}
                className="btn btn-ghost btn-circle btn-sm text-gray-400"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleIndicarProfissional} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Nome completo do profissional *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dra. Camila Rocha"
                  value={novaIndicacao.name}
                  onChange={(e) => setNovaIndicacao({ ...novaIndicacao, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:ring-1 focus:ring-[#844A59] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Especialidade *</label>
                  <select
                    value={novaIndicacao.specialty}
                    onChange={(e) => setNovaIndicacao({ ...novaIndicacao, specialty: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:ring-1 focus:ring-[#844A59] focus:outline-none"
                  >
                    <option value="Terapia Ocupacional">Terapia Ocupacional</option>
                    <option value="Fonoaudiologia">Fonoaudiologia</option>
                    <option value="Psicologia">Psicologia</option>
                    <option value="Neuropediatria">Neuropediatria</option>
                    <option value="Psicopedagogia">Psicopedagogia</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Cidade / Região</label>
                  <input
                    type="text"
                    placeholder="Ex: Recife, PE"
                    value={novaIndicacao.city}
                    onChange={(e) => setNovaIndicacao({ ...novaIndicacao, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:ring-1 focus:ring-[#844A59] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Foco / Áreas que atende bem</label>
                <input
                  type="text"
                  placeholder="Ex: TEA, Atraso de Linguagem, Sensorial"
                  value={novaIndicacao.experience}
                  onChange={(e) => setNovaIndicacao({ ...novaIndicacao, experience: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:ring-1 focus:ring-[#844A59] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Por que você recomenda? (Seu depoimento)</label>
                <textarea
                  rows={3}
                  placeholder="Conte um pouco de como foi o acolhimento do seu filho por este profissional..."
                  value={novaIndicacao.relatoInicial}
                  onChange={(e) => setNovaIndicacao({ ...novaIndicacao, relatoInicial: e.target.value })}
                  className="w-full p-2.5 text-xs bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:ring-1 focus:ring-[#844A59] focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setMostrarModalIndicar(false)}
                  className="btn btn-ghost btn-sm text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#844A59] hover:bg-[#6e3d4a] text-white text-xs font-semibold rounded-xl transition-colors"
                >
                  Salvar Indicação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL DE RELATO DO FEED */}
      {mostrarModalPost && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#EBE5E5]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900 text-base">Partilhar com a rede</h3>
              <button
                onClick={() => setMostrarModalPost(false)}
                className="text-gray-400 hover:text-gray-600 text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCriarPost} className="space-y-4">
              <textarea
                rows={4}
                required
                value={textoPost}
                onChange={(e) => setTextoPost(e.target.value)}
                placeholder="Escreve sobre uma vitória do dia, coloca uma dúvida ou partilha um desabafo. Aqui ninguém te julga..."
                className="w-full p-3 text-sm bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#844A59] resize-none"
              />

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                  <input
                    type="checkbox"
                    checked={postAnonimo}
                    onChange={(e) => setPostAnonimo(e.target.checked)}
                    className="accent-[#844A59] w-4 h-4 rounded"
                  />
                  Publicar de forma anónima
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMostrarModalPost(false)}
                    className="px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-100 rounded-lg"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold bg-[#844A59] hover:bg-[#6e3d4a] text-white rounded-lg transition-colors"
                  >
                    Publicar
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}