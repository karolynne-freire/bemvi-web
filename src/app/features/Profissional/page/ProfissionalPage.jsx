import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MAPPING_CONTROLLER_PROFISSIONAL } from "../service/profissionalService";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import { atualizar, buscarPorId, cadastrar } from "../../../shared/services/crudService";

export default function ProfissionalPage() {
  const navigate = useNavigate();

  const [lista, setLista] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState("profissionais");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [termoBusca, setTermoBusca] = useState("");
  const [profissionalDetalhe, setProfissionalDetalhe] = useState(null);

  // Feed da Comunidade (em memória)
  const [textoPost, setTextoPost] = useState("");
  const [postAnonimo, setPostAnonimo] = useState(true);
  const [posts, setPosts] = useState([
    {
      id: "1",
      autora: "Mãe atípica",
      anonimo: true,
      tempo: "Há 2 horas",
      conteudo:
        "Hoje meu filho conseguiu ficar 15 minutos na sala de aula sem crise sensorial pela primeira vez usando o abafador de ruído. Queria só registar aqui porque sei que vocês compreendem a dimensão desta vitória!",
      apoios: 18,
      comentarios: 6,
    },
  ]);

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const data = await listar(MAPPING_CONTROLLER_PROFISSIONAL);
      setLista(data);
    } catch (erro) {
      toast.error("Erro ao carregar lista de profissionais.");
    }
  }

  function editar(id) {
    navigate(`/profissional-form/${id}`);
  }

  async function confirmarRemover(id) {
    if (!confirm("Deseja realmente excluir este profissional?")) {
      return;
    }

    try {
      await remover(MAPPING_CONTROLLER_PROFISSIONAL, id);
      await carregar();
      toast.success("Profissional removido com sucesso!");
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao tentar remover o profissional.");
    }
  }

  async function detalhar(id) {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_PROFISSIONAL, id);
      setProfissionalDetalhe(data);
      document.getElementById("modal-detalhar-profissional").showModal();
    } catch (erro) {
      toast.error("Erro ao carregar detalhes do profissional.");
    }
  }

  function handleCriarPost(e) {
    e.preventDefault();
    if (!textoPost.trim()) return;

    const novoPost = {
      id: String(Date.now()),
      autora: postAnonimo ? "Mãe atípica" : "Karolynne Freire",
      anonimo: postAnonimo,
      tempo: "Agora mesmo",
      conteudo: textoPost,
      apoios: 1,
      comentarios: 0,
    };

    setPosts([novoPost, ...posts]);
    setTextoPost("");
    document.getElementById("modal-novo-post").close();
    toast.success("Relato partilhado na comunidade!");
  }

  const profissionaisFiltrados = lista.filter((prof) => {
    const busca = termoBusca.toLowerCase();
    const combinaTexto =
      (prof.nome || "").toLowerCase().includes(busca) ||
      (prof.especialidade || "").toLowerCase().includes(busca) ||
      (prof.cidade || "").toLowerCase().includes(busca);

    const combinaCategoria =
      categoriaSelecionada === "Todas" ||
      (prof.especialidade || "").toLowerCase().includes(categoriaSelecionada.toLowerCase());

    return combinaTexto && combinaCategoria;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col">
      <Menu />
      <Breadcrumbs
        items={[
          { label: "BemVi" },
          { label: abaAtiva === "profissionais" ? "Especialistas" : "Comunidade" },
        ]}
      />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <main className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900">Rede de Apoio 🌿</h1>
                  <span className="text-[11px] font-medium bg-[#844A59]/10 text-[#844A59] px-2.5 py-0.5 rounded-full">
                    Espaço Protegido
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5">
                  Especialistas indicados por mães atípicas e espaço de acolhimento.
                </p>
              </div>

              <div>
                {abaAtiva === "profissionais" ? (
                  <NewButton destino="/profissional-form" />
                ) : (
                  <button
                    type="button"
                    onClick={() => document.getElementById("modal-novo-post").showModal()}
                    className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl"
                  >
                    + Desabafar ou Partilhar
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 bg-[#FAF7F6] p-1 rounded-xl border border-[#EBE5E5] w-fit">
              <button
                type="button"
                onClick={() => setAbaAtiva("profissionais")}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  abaAtiva === "profissionais"
                    ? "bg-white text-[#844A59] shadow-xs"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Especialistas ({lista.length})
              </button>
              <button
                type="button"
                onClick={() => setAbaAtiva("feed")}
                className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  abaAtiva === "feed"
                    ? "bg-white text-[#844A59] shadow-xs"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Comunidade
              </button>
            </div>
          </div>

          {abaAtiva === "profissionais" && (
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-2xl border border-[#EBE5E5] space-y-3">
                <input
                  type="text"
                  placeholder="Pesquisar por nome, especialidade ou cidade..."
                  value={termoBusca}
                  onChange={(e) => setTermoBusca(e.target.value)}
                  className="input input-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-sm"
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                    Filtro rápido:
                  </span>
                  {["Todas", "Terapia Ocupacional", "Fonoaudiologia", "Psicologia"].map((cat) => (
                    <button
                      type="button"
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

              {profissionaisFiltrados.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-[#EBE5E5] text-center text-sm text-gray-500">
                  Nenhum profissional encontrado. Clique em <strong>Novo</strong> para indicar o primeiro!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profissionaisFiltrados.map((prof) => {
                    const initials = (prof.nome || "")
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")
                      .toUpperCase();

                    return (
                      <article
                        key={prof.id}
                        className="group relative overflow-hidden rounded-2xl border border-[#EBE5E5] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
                      >
                        <div className="absolute top-0 left-0 h-1 w-full bg-[#844A59]" />

                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className="badge badge-ghost text-xs text-gray-500">
                              Indicado pela rede
                            </span>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => editar(prof.id)}
                                title="Editar"
                                className="btn btn-ghost btn-xs text-gray-500 hover:text-amber-600"
                              >
                                ✏️
                              </button>
                              <button
                                type="button"
                                onClick={() => confirmarRemover(prof.id)}
                                title="Remover"
                                className="btn btn-ghost btn-xs text-gray-500 hover:text-red-600"
                              >
                                🗑️
                              </button>
                            </div>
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
                                {prof.especialidade}
                              </p>
                            </div>
                          </div>

                          <div className="divider my-3" />

                          <div className="space-y-2.5">
                            <div className="flex items-center gap-3 text-xs">
                              <span className="text-sm">📍</span>
                              <div>
                                <p className="text-gray-400 text-[11px]">Cidade / Região</p>
                                <p className="text-gray-800 font-medium">{prof.cidade}</p>
                              </div>
                            </div>

                            {prof.contato && (
                              <div className="flex items-center gap-3 text-xs">
                                <span className="text-sm">📞</span>
                                <div>
                                  <p className="text-gray-400 text-[11px]">Contato</p>
                                  <p className="text-gray-800 font-medium">{prof.contato}</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-6 pt-3 border-t border-gray-100">
                          <button
                            type="button"
                            className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] border-none w-full text-white"
                            onClick={() => detalhar(prof.id)}
                          >
                            Ver detalhes
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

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
                        <span className="text-xs font-semibold text-gray-800">{post.autora}</span>
                        {post.anonimo && (
                          <span className="ml-2 text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
                            Identidade protegida
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-400">{post.tempo}</span>
                  </div>

                  <p className="text-sm text-gray-700 leading-relaxed">{post.conteudo}</p>

                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                    <span>🤍 {post.apoios} Acolhimentos</span>
                    <span>💬 {post.comentarios} Comentários</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] shadow-xs">
            <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <span>💡</span> Conhece um bom especialista?
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Compartilhe terapeutas que foram empáticos com seu filho e ajude outras mães que estão
              no início do diagnóstico.
            </p>
            <button
              type="button"
              onClick={() => navigate("/profissional-form")}
              className="btn btn-sm w-full bg-[#844A59]/10 text-[#844A59] hover:bg-[#844A59]/20 border-none rounded-xl"
            >
              Indicar Terapeuta / Médico
            </button>
          </div>
        </aside>
      </div>

      <dialog id="modal-detalhar-profissional" className="modal">
        <div className="modal-box bg-white border border-[#EBE5E5]">
          <h3 className="font-bold text-lg text-gray-900">Dados do Profissional</h3>
          <div className="divider" />
          {profissionalDetalhe && (
            <div className="space-y-3 text-sm">
              <p>
                <strong>Nome:</strong> {profissionalDetalhe.nome}
              </p>
              <p>
                <strong>Especialidade:</strong> {profissionalDetalhe.especialidade}
              </p>
              <p>
                <strong>Cidade:</strong> {profissionalDetalhe.cidade}
              </p>
              <p>
                <strong>Contato:</strong> {profissionalDetalhe.contato || "Não informado"}
              </p>
            </div>
          )}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-sm">Fechar</button>
            </form>
          </div>
        </div>
      </dialog>

      <dialog id="modal-novo-post" className="modal">
        <div className="modal-box bg-white border border-[#EBE5E5]">
          <h3 className="font-bold text-gray-900 text-base mb-2">Partilhar com a rede</h3>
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
                  onClick={() => document.getElementById("modal-novo-post").close()}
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