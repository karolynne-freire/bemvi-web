// src/app/features/Cliente/page/AreaMae.jsx
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import { cadastrar, listar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_FILHO } from "../../Filho/service/filhoService";
import { MAPPING_CONTROLLER_CONDICAO } from "../../Profissional/service/condicaoService";
import {
  buscarCompativeisComFilho,
  buscarPorCondicao,
  MAPPING_CONTROLLER_PROFISSIONAL,
} from "../../Profissional/service/profissionalService";
import { MAPPING_CONTROLLER_RELATO_AVALIACAO } from "../../Profissional/service/relatoAvaliacaoService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../service/maeCuidadoraService";

export default function AreaMae() {
  const [abaAtiva, setAbaAtiva] = useState("profissionais");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [filhoSelecionadoId, setFilhoSelecionadoId] = useState("");
  const [termoBusca, setTermoBusca] = useState("");

  // Dados reais do banco
  const [maeLogada, setMaeLogada] = useState({
    id: null,
    nome: "Mãe Cuidadora",
    modoAnonimo: true,
  });
  const [profissionais, setProfissionais] = useState([]);
  const [condicoes, setCondicoes] = useState([]);
  const [filhos, setFilhos] = useState([]);
  const [avaliacoes, setAvaliacoes] = useState([]);

  // Modais DaisyUI
  const [profissionalSelecionado, setProfissionalSelecionado] = useState(null);

  // Formulário: Post na Comunidade
  const [postAnonimo, setPostAnonimo] = useState(true);
  const [textoPost, setTextoPost] = useState("");
  const [posts, setPosts] = useState([
    {
      id: "1",
      autora: "Mãe atípica",
      anonimo: true,
      tempo: "Há 2 horas",
      conteudo:
        "Hoje meu filho conseguiu ficar 15 minutos na sala de aula sem crise sensorial pela primeira vez usando o abafador de ruído. Queria só registar aqui porque sei que vocês compreendem a dimensão desta vitória!",
      comentarios: 6,
      apoios: 18,
    },
  ]);

  // Formulário: Indicar Profissional (alinhado ao ProfissionalDTO)
  const [novaIndicacao, setNovaIndicacao] = useState({
    nome: "",
    registroProfissional: "",
    condicoesIds: [],
    relatoInicial: "",
  });

  // Formulário: Avaliar Profissional Selecionado (alinhado ao RelatoAvaliacaoDTO)
  const [novoComentario, setNovoComentario] = useState("");
  const [novaNota, setNovaNota] = useState(5);
  const [comentarioAnonimo, setComentarioAnonimo] = useState(false);

  useEffect(() => {
    carregarDadosIniciais();
  }, []);

  async function carregarDadosIniciais() {
    try {
      const [profsData, condsData, maesData, filhosData, avaliacoesData] =
        await Promise.all([
          listar(MAPPING_CONTROLLER_PROFISSIONAL),
          listar(MAPPING_CONTROLLER_CONDICAO),
          listar(MAPPING_CONTROLLER_MAE_CUIDADORA),
          listar(MAPPING_CONTROLLER_FILHO),
          listar(MAPPING_CONTROLLER_RELATO_AVALIACAO),
        ]);

      setProfissionais(profsData);
      setCondicoes(condsData);
      setFilhos(filhosData);
      setAvaliacoes(avaliacoesData);

      const emailLogado = localStorage.getItem("userEmail");
      const maeEncontrada =
        maesData.find((m) => m.email === emailLogado) || maesData[0];

      if (maeEncontrada) {
        setMaeLogada(maeEncontrada);
        setPostAnonimo(maeEncontrada.modoAnonimo ?? true);
      }
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar dados da rede BemVi.");
    }
  }

  async function handleFiltrarPorCondicao(condicaoId) {
    setFilhoSelecionadoId("");
    setCategoriaSelecionada(condicaoId);

    try {
      if (condicaoId === "Todas") {
        const todos = await listar(MAPPING_CONTROLLER_PROFISSIONAL);
        setProfissionais(todos);
      } else {
        const filtrados = await buscarPorCondicao(condicaoId);
        setProfissionais(filtrados);
      }
    } catch (erro) {
      toast.error("Erro ao filtrar especialistas.");
    }
  }

  async function handleFiltrarPorFilho(idFilho) {
    setCategoriaSelecionada("Todas");
    setFilhoSelecionadoId(idFilho);

    try {
      if (!idFilho) {
        const todos = await listar(MAPPING_CONTROLLER_PROFISSIONAL);
        setProfissionais(todos);
      } else {
        const compativeis = await buscarCompativeisComFilho(idFilho);
        setProfissionais(compativeis);
      }
    } catch (erro) {
      toast.error("Erro ao buscar especialistas compatíveis.");
    }
  }

  function toggleCondicaoIndicacao(condicaoId) {
    const existe = novaIndicacao.condicoesIds.includes(condicaoId);
    const atualizadas = existe
      ? novaIndicacao.condicoesIds.filter((id) => id !== condicaoId)
      : [...novaIndicacao.condicoesIds, condicaoId];
    setNovaIndicacao({ ...novaIndicacao, condicoesIds: atualizadas });
  }

  // Indicar Novo Profissional no Banco
  async function handleIndicarProfissional(e) {
    e.preventDefault();
    if (
      !novaIndicacao.nome.trim() ||
      !novaIndicacao.registroProfissional.trim()
    ) {
      toast.warning("Informe o nome e o registro profissional.");
      return;
    }
    if (novaIndicacao.condicoesIds.length === 0) {
      toast.warning("Selecione ao menos uma condição atendida.");
      return;
    }

    try {
      const profCadastrado = await cadastrar(MAPPING_CONTROLLER_PROFISSIONAL, {
        nome: novaIndicacao.nome,
        registroProfissional: novaIndicacao.registroProfissional,
        condicoesIds: novaIndicacao.condicoesIds,
      });

      // Se a mãe escreveu um depoimento inicial, já salva como RelatoAvaliacao
      if (novaIndicacao.relatoInicial.trim() && profCadastrado?.id) {
        await cadastrar(MAPPING_CONTROLLER_RELATO_AVALIACAO, {
          comentario: novaIndicacao.relatoInicial,
          nota: 5,
          profissionalId: profCadastrado.id,
          maeId: maeLogada.id,
        });
      }

      await carregarDadosIniciais();
      setNovaIndicacao({
        nome: "",
        registroProfissional: "",
        condicoesIds: [],
        relatoInicial: "",
      });
      document.getElementById("modal-indicar-mae").close();
      toast.success("Especialista indicado com sucesso!");
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao indicar profissional.");
    }
  }

  // Adicionar Avaliação no Banco (/api/relato-avaliacao)
  async function handleEnviarAvaliacao(e) {
    e.preventDefault();
    if (!novoComentario.trim() || !profissionalSelecionado) return;

    try {
      await cadastrar(MAPPING_CONTROLLER_RELATO_AVALIACAO, {
        comentario: novoComentario,
        nota: Number(novaNota),
        profissionalId: profissionalSelecionado.id,
        maeId: comentarioAnonimo ? null : maeLogada.id,
      });

      const avaliacoesAtualizadas = await listar(
        MAPPING_CONTROLLER_RELATO_AVALIACAO,
      );
      setAvaliacoes(avaliacoesAtualizadas);
      setNovoComentario("");
      toast.success("Avaliação publicada com sucesso!");
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao salvar avaliação.");
    }
  }

  // Enviar Relato no Feed
  function handleCriarPost(e) {
    e.preventDefault();
    if (!textoPost.trim()) return;

    const novoPost = {
      id: String(Date.now()),
      autora: postAnonimo ? "Mãe atípica" : maeLogada.nome,
      anonimo: postAnonimo,
      tempo: "Agora mesmo",
      conteudo: textoPost,
      comentarios: 0,
      apoios: 1,
    };

    setPosts([novoPost, ...posts]);
    setTextoPost("");
    document.getElementById("modal-post-mae").close();
    toast.success("Relato partilhado na comunidade!");
  }

  const profissionaisFiltrados = profissionais.filter((prof) => {
    const busca = termoBusca.toLowerCase();
    const condicoesTexto = (prof.condicoes || [])
      .map((c) => c.nome || c.descricao || "")
      .join(" ")
      .toLowerCase();

    return (
      (prof.nome || "").toLowerCase().includes(busca) ||
      (prof.registroProfissional || "").toLowerCase().includes(busca) ||
      condicoesTexto.includes(busca)
    );
  });

  const avaliacoesDoProfissional = profissionalSelecionado
    ? avaliacoes.filter(
        (av) => av.profissionalId === profissionalSelecionado.id,
      )
    : [];

  const primeiroNome = (maeLogada.nome || "Mãe").split(" ")[0];

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col font-sans">
      <Menu />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* COLUNA PRINCIPAL */}
        <main className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Olá, {primeiroNome} 🌿
                </h1>
                <span className="text-[11px] font-medium bg-[#844A59]/10 text-[#844A59] px-2.5 py-0.5 rounded-full">
                  Espaço Protegido
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Rede de apoio colaborativa. Avalie profissionais e indique quem
                já ajudou você.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
              <div className="flex items-center gap-1 bg-[#FAF7F6] p-1 rounded-xl border border-[#EBE5E5]">
                <button
                  type="button"
                  onClick={() => setAbaAtiva("profissionais")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    abaAtiva === "profissionais"
                      ? "bg-white text-[#844A59] shadow-xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Especialistas
                </button>
                <button
                  type="button"
                  onClick={() => setAbaAtiva("feed")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    abaAtiva === "feed"
                      ? "bg-white text-[#844A59] shadow-xs"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  Comunidade
                </button>
              </div>

              {abaAtiva === "profissionais" ? (
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("modal-indicar-mae").showModal()
                  }
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl"
                >
                  + Indicar Profissional
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("modal-post-mae").showModal()
                  }
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl"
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Pesquisar por nome, registro ou condição..."
                    value={termoBusca}
                    onChange={(e) => setTermoBusca(e.target.value)}
                    className="input input-bordered md:col-span-2 w-full bg-[#FAF7F6] border-[#EBE5E5] text-sm"
                  />

                  <select
                    value={filhoSelecionadoId}
                    onChange={(e) => handleFiltrarPorFilho(e.target.value)}
                    className="select select-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
                  >
                    <option value="">Compatíveis com meu filho</option>
                    {filhos.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.nome} {f.diagnostico ? `(${f.diagnostico})` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {condicoes.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                      Filtro rápido:
                    </span>
                    <button
                      type="button"
                      onClick={() => handleFiltrarPorCondicao("Todas")}
                      className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                        categoriaSelecionada === "Todas"
                          ? "bg-[#844A59] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      Todas
                    </button>
                    {condicoes.map((cond) => (
                      <button
                        type="button"
                        key={cond.id}
                        onClick={() => handleFiltrarPorCondicao(cond.id)}
                        className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                          categoriaSelecionada === cond.id
                            ? "bg-[#844A59] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {cond.nome || cond.descricao}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Grid dos Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profissionaisFiltrados.map((prof) => {
                  const initials = (prof.nome || "")
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase();

                  const avalsProf = avaliacoes.filter(
                    (a) => a.profissionalId === prof.id,
                  );
                  const mediaNota =
                    avalsProf.length > 0
                      ? avalsProf.reduce(
                          (acc, item) => acc + (item.nota || 5),
                          0,
                        ) / avalsProf.length
                      : 5.0;

                  return (
                    <article
                      key={prof.id}
                      className="group relative overflow-hidden rounded-2xl border border-[#EBE5E5] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
                    >
                      <div className="absolute top-0 left-0 h-1 w-full bg-[#844A59]" />

                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="badge badge-success badge-outline gap-1 text-xs">
                            <span>✓</span> Verificado
                          </span>
                          <span className="text-xs text-gray-400">♥</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#844A59]/10 text-[#844A59] text-lg font-bold">
                            {initials}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-bold text-gray-900 text-base leading-tight truncate">
                              {prof.nome}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#844A59] font-medium truncate">
                              {prof.registroProfissional}
                            </p>
                            <div className="mt-1 flex items-center gap-1 text-xs">
                              <span className="text-amber-400">★</span>
                              <strong className="text-gray-800">
                                {mediaNota.toFixed(1)}
                              </strong>
                              <span className="text-gray-400">
                                ({avalsProf.length}{" "}
                                {avalsProf.length === 1
                                  ? "avaliação"
                                  : "avaliações"}
                                )
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="divider my-3" />

                        <div className="space-y-2.5">
                          <div className="flex items-center gap-3 text-xs">
                            <span className="text-sm">🎓</span>
                            <div>
                              <p className="text-gray-400 text-[11px]">
                                Registro profissional
                              </p>
                              <p className="text-gray-800 font-medium">
                                {prof.registroProfissional}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 text-xs">
                            <span className="text-sm">💜</span>
                            <div>
                              <p className="text-gray-400 text-[11px] mb-1">
                                Área de atuação
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {(prof.condicoes || []).map((c) => (
                                  <span
                                    key={c.id}
                                    className="text-[11px] px-2 py-0.5 rounded-full bg-[#844A59]/10 text-[#844A59] font-medium"
                                  >
                                    {c.nome || c.descricao}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-3 border-t border-gray-100">
                        <button
                          type="button"
                          className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] border-none w-full text-white"
                          onClick={() => {
                            setProfissionalSelecionado(prof);
                            document
                              .getElementById("modal-avaliar-mae")
                              .showModal();
                          }}
                        >
                          Ver perfil e avaliações ({avalsProf.length})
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
                    <span className="text-[11px] text-gray-400">
                      {post.tempo}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 leading-relaxed">
                    {post.conteudo}
                  </p>

                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                    <span>🤍 {post.apoios} Acolhimentos</span>
                    <span>💬 {post.comentarios} Comentários</span>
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
              Compartilhe terapeutas que foram empáticos com seu filho e ajude
              outras mães que estão no início do diagnóstico.
            </p>
            <button
              type="button"
              onClick={() =>
                document.getElementById("modal-indicar-mae").showModal()
              }
              className="btn btn-sm w-full bg-[#844A59]/10 text-[#844A59] hover:bg-[#844A59]/20 border-none rounded-xl"
            >
              Indicar Terapeuta / Médico
            </button>
          </div>

          <div className="bg-[#844A59]/5 border border-[#844A59]/15 p-5 rounded-2xl">
            <h3 className="font-bold text-[#844A59] text-xs uppercase tracking-wider mb-2">
              Avaliações Responsáveis
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Conte sobre a empatia, pontualidade e acolhimento com a criança. O
              BemVi valoriza relatos construtivos e humanos.
            </p>
          </div>
        </aside>
      </div>

      {/* MODAL 1: DETALHES DO PROFISSIONAL + AVALIAÇÕES */}
      <dialog id="modal-avaliar-mae" className="modal">
        <div className="modal-box max-w-2xl bg-white border border-[#EBE5E5]">
          {profissionalSelecionado && (
            <>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">
                    {profissionalSelecionado.nome}
                  </h3>
                  <p className="text-xs text-[#844A59] font-medium">
                    {profissionalSelecionado.registroProfissional}
                  </p>
                </div>
                <form method="dialog">
                  <button className="btn btn-ghost btn-circle btn-sm text-gray-400">
                    ✕
                  </button>
                </form>
              </div>

              <div className="divider my-3" />

              <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-1">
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
                      className="textarea textarea-bordered w-full text-xs bg-white resize-none"
                    />

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                        <input
                          type="checkbox"
                          checked={comentarioAnonimo}
                          onChange={(e) =>
                            setComentarioAnonimo(e.target.checked)
                          }
                          className="checkbox checkbox-xs accent-[#844A59]"
                        />
                        Avaliar de forma anônima
                      </label>

                      <button
                        type="submit"
                        className="btn btn-xs bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none"
                      >
                        Publicar avaliação
                      </button>
                    </div>
                  </form>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3">
                    Relatos de outras mães ({avaliacoesDoProfissional.length})
                  </h4>

                  {avaliacoesDoProfissional.length === 0 ? (
                    <p className="text-xs text-gray-400 italic">
                      Ainda não há avaliações para este perfil. Seja a primeira
                      a avaliar!
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {avaliacoesDoProfissional.map((c) => (
                        <div
                          key={c.id}
                          className="p-3.5 bg-white border border-gray-100 rounded-xl shadow-xs"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-gray-800">
                              {c.maeId ? "Mãe Verificada" : "Mãe da comunidade"}
                            </span>
                            <span className="text-amber-500 text-xs font-bold">
                              ★ {c.nota}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {c.comentario}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>fechar</button>
        </form>
      </dialog>

      {/* MODAL 2: INDICAR PROFISSIONAL */}
      <dialog id="modal-indicar-mae" className="modal">
        <div className="modal-box max-w-lg bg-white border border-[#EBE5E5]">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="font-bold text-gray-900 text-base">
                Indicar um Profissional
              </h3>
              <p className="text-xs text-gray-500">
                Ajude outras mães compartilhando especialistas que você
                recomenda.
              </p>
            </div>
            <form method="dialog">
              <button className="btn btn-ghost btn-circle btn-sm text-gray-400">
                ✕
              </button>
            </form>
          </div>

          <div className="divider my-2" />

          <form onSubmit={handleIndicarProfissional} className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Nome completo do profissional *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Dra. Camila Rocha"
                value={novaIndicacao.nome}
                onChange={(e) =>
                  setNovaIndicacao({ ...novaIndicacao, nome: e.target.value })
                }
                className="input input-bordered input-sm w-full bg-[#FAF7F6]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Registro Profissional (CRP, CREFITO, CRFa, CRM) *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: CREFITO 14890-TO"
                value={novaIndicacao.registroProfissional}
                onChange={(e) =>
                  setNovaIndicacao({
                    ...novaIndicacao,
                    registroProfissional: e.target.value,
                  })
                }
                className="input input-bordered input-sm w-full bg-[#FAF7F6]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Condições / Especialidades atendidas *
              </label>
              <div className="grid grid-cols-2 gap-2 bg-[#FAF7F6] p-3 rounded-xl border border-[#EBE5E5] max-h-32 overflow-y-auto">
                {condicoes.map((cond) => (
                  <label
                    key={cond.id}
                    className="flex items-center gap-2 text-xs cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={novaIndicacao.condicoesIds.includes(cond.id)}
                      onChange={() => toggleCondicaoIndicacao(cond.id)}
                      className="checkbox checkbox-xs accent-[#844A59]"
                    />
                    <span>{cond.nome || cond.descricao}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Por que você recomenda? (Seu depoimento)
              </label>
              <textarea
                rows={3}
                placeholder="Conte um pouco de como foi o acolhimento do seu filho..."
                value={novaIndicacao.relatoInicial}
                onChange={(e) =>
                  setNovaIndicacao({
                    ...novaIndicacao,
                    relatoInicial: e.target.value,
                  })
                }
                className="textarea textarea-bordered w-full text-xs bg-[#FAF7F6] resize-none"
              />
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("modal-indicar-mae").close()
                }
                className="btn btn-ghost btn-sm"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none"
              >
                Salvar Indicação
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {/* MODAL 3: RELATO DO FEED */}
      <dialog id="modal-post-mae" className="modal">
        <div className="modal-box max-w-lg bg-white border border-[#EBE5E5]">
          <h3 className="font-bold text-gray-900 text-base mb-2">
            Partilhar com a rede
          </h3>
          <div className="divider my-2" />
          <form onSubmit={handleCriarPost} className="space-y-4">
            <textarea
              rows={4}
              required
              value={textoPost}
              onChange={(e) => setTextoPost(e.target.value)}
              placeholder="Escreva sobre uma vitória do dia ou partilhe um desabafo..."
              className="textarea textarea-bordered w-full text-sm bg-[#FAF7F6] resize-none"
            />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={postAnonimo}
                  onChange={(e) => setPostAnonimo(e.target.checked)}
                  className="checkbox checkbox-xs accent-[#844A59]"
                />
                Publicar de forma anônima
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("modal-post-mae").close()
                  }
                  className="btn btn-ghost btn-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none"
                >
                  Publicar
                </button>
              </div>
            </div>
          </form>
        </div>
      </dialog>

      <Footer />
    </div>
  );
}
