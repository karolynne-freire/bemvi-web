// src/features/Cliente/page/AreaMae.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { cadastrar, listar } from "../../../shared/services/crudService";
import ChatAgenteBemVi from "../components/ChatAgenteBemVi";

export default function AreaMae() {
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(true);
  const [profissionais, setProfissionais] = useState([]);
  const [condicoes, setCondicoes] = useState([]);
  const [maes, setMaes] = useState([]);
  const [filhos, setFilhos] = useState([]);
  const [relatos, setRelatos] = useState([]);

  // Filtros
  const [busca, setBusca] = useState("");
  const [condicaoSelecionada, setCondicaoSelecionada] = useState("");
  const [filhoSelecionadoId, setFilhoSelecionadoId] = useState("");

  // Publicação rápida no topo do Feed
  const [novoRelato, setNovoRelato] = useState({
    profissionalId: "",
    nota: 5,
    comentario: "",
    anonimo: false,
  });
  const [publicandoRelato, setPublicandoRelato] = useState(false);

  // Interações no Feed (apoios locais e comentários persistidos no backend)
  const [apoiosIds, setApoiosIds] = useState([]);
  const [comentariosFeed, setComentariosFeed] = useState({});
  const [textoComentario, setTextoComentario] = useState({});
  const [comentariosAbertos, setComentariosAbertos] = useState({});
  const [enviandoComentario, setEnviandoComentario] = useState({});

  // Modal: Indicar Profissional
  const [modalIndicarAberto, setModalIndicarAberto] = useState(false);
  const [salvandoProf, setSalvandoProf] = useState(false);
  const [novoProf, setNovoProf] = useState({
    nome: "",
    registroProfissional: "",
    condicoesIds: [],
  });

  const userEmail = localStorage.getItem("userEmail") || "";

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    setCarregando(true);
    try {
      const resultados = await Promise.allSettled([
        listar("/api/profissionais"),
        listar("/api/condicoes"),
        listar("/api/maecuidadora"),
        listar("/api/filhos"),
        listar("/api/relato-avaliacao"),
        listar("/api/comentarios-relato"),
      ]);

      const [
        resProf,
        resCond,
        resMaes,
        resFilhos,
        resRelatos,
        resComentarios,
      ] = resultados;

      if (resProf.status === "fulfilled") {
        setProfissionais(Array.isArray(resProf.value) ? resProf.value : []);
      }
      if (resCond.status === "fulfilled") {
        setCondicoes(Array.isArray(resCond.value) ? resCond.value : []);
      }
      if (resMaes.status === "fulfilled") {
        setMaes(Array.isArray(resMaes.value) ? resMaes.value : []);
      }
      if (resFilhos.status === "fulfilled") {
        setFilhos(Array.isArray(resFilhos.value) ? resFilhos.value : []);
      }
      if (resRelatos.status === "fulfilled") {
        setRelatos(Array.isArray(resRelatos.value) ? resRelatos.value : []);
      }
      if (resComentarios.status === "fulfilled") {
        const listaComent = Array.isArray(resComentarios.value)
          ? resComentarios.value
          : [];
        const agrupados = {};
        listaComent.forEach((com) => {
          const rId = String(com.relatoId);
          if (!agrupados[rId]) agrupados[rId] = [];
          agrupados[rId].push(com);
        });
        setComentariosFeed(agrupados);
      }

      const houveFalha = resultados.some((r) => r.status === "rejected");
      if (houveFalha) {
        console.error("Falhas ao carregar dados:", resultados);
        toast.warning("Alguns dados não puderam ser carregados completamente.");
      }
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar dados da rede.");
    } finally {
      setCarregando(false);
    }
  }

  // Identifica a mãe logada pelo e-mail salvo no login
  const maeLogada = useMemo(() => {
    if (!userEmail || maes.length === 0) return null;
    return (
      maes.find(
        (m) => m.email?.toLowerCase().trim() === userEmail.toLowerCase().trim()
      ) || null
    );
  }, [maes, userEmail]);

  // Sincroniza preferência de anonimato do perfil da mãe no formulário de publicação
  useEffect(() => {
    if (maeLogada) {
      setNovoRelato((prev) => ({
        ...prev,
        anonimo: Boolean(maeLogada.modoAnonimo),
      }));
    }
  }, [maeLogada]);

  // Mapa rápido de mães por ID para resolver nomes
  const mapaMaes = useMemo(() => {
    const mapa = {};
    maes.forEach((m) => {
      mapa[String(m.id)] = m;
    });
    return mapa;
  }, [maes]);

  // Filhos vinculados à mãe logada
  const meusFilhos = useMemo(() => {
    if (!maeLogada) return [];
    if (Array.isArray(maeLogada.filhos) && maeLogada.filhos.length > 0) {
      return maeLogada.filhos;
    }
    return filhos.filter(
      (f) => f.mae?.id === maeLogada.id || f.maeCuidadora?.id === maeLogada.id
    );
  }, [maeLogada, filhos]);

  // Filho selecionado no filtro lateral
  const filhoSelecionado = useMemo(() => {
    if (!filhoSelecionadoId) return null;
    return (
      meusFilhos.find((f) => String(f.id) === String(filhoSelecionadoId)) ||
      null
    );
  }, [meusFilhos, filhoSelecionadoId]);

  // Nome da condição selecionada no filtro (para contexto do agente)
  const condicaoSelecionadaNome = useMemo(() => {
    if (!condicaoSelecionada) return "";
    return (
      condicoes.find((c) => String(c.id) === String(condicaoSelecionada))
        ?.nome || ""
    );
  }, [condicoes, condicaoSelecionada]);

  // Mapa rápido de profissionais por ID para enriquecer os cards do feed
  const mapaProfissionais = useMemo(() => {
    const mapa = {};
    profissionais.forEach((p) => {
      mapa[String(p.id)] = p;
    });
    return mapa;
  }, [profissionais]);

  // Profissionais filtrados (coluna direita)
  const profissionaisFiltrados = useMemo(() => {
    return profissionais.filter((prof) => {
      const textoBusca = busca.toLowerCase().trim();
      const bateNomeOuRegistro =
        !textoBusca ||
        prof.nome?.toLowerCase().includes(textoBusca) ||
        prof.registroProfissional?.toLowerCase().includes(textoBusca);

      const condsProfIds = (prof.condicoes || []).map((c) => String(c.id));

      const bateCondicaoDropdown =
        !condicaoSelecionada ||
        condsProfIds.includes(String(condicaoSelecionada));

      const bateCondicaoFilho =
        !filhoSelecionado ||
        !filhoSelecionado.condicoes?.length ||
        filhoSelecionado.condicoes.some((fc) =>
          condsProfIds.includes(String(fc.id))
        );

      return bateNomeOuRegistro && bateCondicaoDropdown && bateCondicaoFilho;
    });
  }, [profissionais, busca, condicaoSelecionada, filhoSelecionado]);

  // Feed de relatos ordenado (mais recentes primeiro) e filtrado
  const relatosFiltrados = useMemo(() => {
    const ordenados = [...relatos].sort((a, b) => (b.id || 0) - (a.id || 0));

    return ordenados.filter((rel) => {
      const profId = String(rel.profissional?.id || rel.profissionalId || "");
      const prof = rel.profissional || mapaProfissionais[profId];
      const condsProfIds = (prof?.condicoes || []).map((c) => String(c.id));

      const textoBusca = busca.toLowerCase().trim();
      const bateTexto =
        !textoBusca ||
        rel.comentario?.toLowerCase().includes(textoBusca) ||
        prof?.nome?.toLowerCase().includes(textoBusca);

      const bateCondicaoDropdown =
        !condicaoSelecionada ||
        condsProfIds.includes(String(condicaoSelecionada));

      const bateCondicaoFilho =
        !filhoSelecionado ||
        !filhoSelecionado.condicoes?.length ||
        filhoSelecionado.condicoes.some((fc) =>
          condsProfIds.includes(String(fc.id))
        );

      return bateTexto && bateCondicaoDropdown && bateCondicaoFilho;
    });
  }, [
    relatos,
    mapaProfissionais,
    busca,
    condicaoSelecionada,
    filhoSelecionado,
  ]);

  function resolverAutorRelato(rel) {
    if (rel.anonimo) {
      return { nome: "Mãe atípica", iniciais: "MA" };
    }

    const idMaeRelato = String(
      rel.mae?.id ||
        rel.maeCuidadora?.id ||
        rel.maeId ||
        rel.maeCuidadoraId ||
        ""
    );

    const maeDoRelato =
      rel.mae ||
      rel.maeCuidadora ||
      (idMaeRelato ? mapaMaes[idMaeRelato] : null);

    const nome = rel.maeNome || maeDoRelato?.nome || "Mãe cuidadora";

    return {
      nome,
      iniciais: nome.charAt(0).toUpperCase(),
    };
  }

  function resolverAutorComentario(com) {
    if (com.anonimo) {
      return "Mãe atípica";
    }

    const maeDoComentario = com.maeId ? mapaMaes[String(com.maeId)] : null;
    return com.maeNome || maeDoComentario?.nome || "Mãe cuidadora";
  }

  function mediaNotas(profId) {
    const lista = relatos.filter(
      (r) => String(r.profissional?.id || r.profissionalId) === String(profId)
    );
    if (lista.length === 0) return null;
    const soma = lista.reduce((acc, item) => acc + (Number(item.nota) || 0), 0);
    return {
      media: (soma / lista.length).toFixed(1),
      total: lista.length,
    };
  }

  function renderEstrelas(nota) {
    const n = Math.round(Number(nota) || 0);
    return "★".repeat(n) + "☆".repeat(Math.max(0, 5 - n));
  }

  async function handlePublicarRelato(e) {
    e.preventDefault();
    if (!novoRelato.profissionalId) {
      toast.warning("Selecione o especialista sobre quem você deseja relatar.");
      return;
    }
    if (!novoRelato.comentario.trim()) {
      toast.warning("Escreva seu relato antes de publicar.");
      return;
    }

    setPublicandoRelato(true);
    try {
      await cadastrar("/api/relato-avaliacao", {
        profissionalId: Number(novoRelato.profissionalId),
        maeId: maeLogada?.id || null,
        nota: Number(novoRelato.nota),
        comentario: novoRelato.comentario,
        anonimo: Boolean(novoRelato.anonimo),
      });
      toast.success("Relato publicado no feed da comunidade!");
      setNovoRelato({
        profissionalId: "",
        nota: 5,
        comentario: "",
        anonimo: Boolean(maeLogada?.modoAnonimo),
      });
      carregarDados();
    } catch (erro) {
      console.error(erro);
      toast.error(
        erro?.response?.data?.message || "Erro ao publicar relato."
      );
    } finally {
      setPublicandoRelato(false);
    }
  }

  function toggleApoio(relatoId) {
    setApoiosIds((prev) =>
      prev.includes(relatoId)
        ? prev.filter((id) => id !== relatoId)
        : [...prev, relatoId]
    );
  }

  async function handleAdicionarComentarioFeed(relatoId, e) {
    e.preventDefault();
    const texto = (textoComentario[relatoId] || "").trim();
    if (!texto) return;

    const chaveRelato = String(relatoId);
    setEnviandoComentario((prev) => ({ ...prev, [chaveRelato]: true }));

    try {
      const criado = await cadastrar("/api/comentarios-relato", {
        relatoId: Number(relatoId),
        maeId: maeLogada?.id || null,
        texto,
        anonimo: Boolean(novoRelato.anonimo),
      });

      const comentarioNormalizado = {
        ...criado,
        relatoId: criado?.relatoId ?? Number(relatoId),
        maeId: criado?.maeId ?? maeLogada?.id ?? null,
        maeNome: criado?.maeNome ?? maeLogada?.nome ?? null,
        anonimo:
          criado?.anonimo !== undefined
            ? Boolean(criado.anonimo)
            : Boolean(novoRelato.anonimo),
        texto: criado?.texto ?? texto,
      };

      setComentariosFeed((prev) => ({
        ...prev,
        [chaveRelato]: [...(prev[chaveRelato] || []), comentarioNormalizado],
      }));
      setTextoComentario((prev) => ({ ...prev, [relatoId]: "" }));
    } catch (erro) {
      console.error(erro);
      toast.error(
        erro?.response?.data?.message || "Erro ao salvar comentário."
      );
    } finally {
      setEnviandoComentario((prev) => ({ ...prev, [chaveRelato]: false }));
    }
  }

  function toggleCondicaoNovoProf(idCond) {
    setNovoProf((prev) => {
      const existe = prev.condicoesIds.includes(idCond);
      return {
        ...prev,
        condicoesIds: existe
          ? prev.condicoesIds.filter((id) => id !== idCond)
          : [...prev.condicoesIds, idCond],
      };
    });
  }

  async function handleIndicarProfissional(e) {
    e.preventDefault();
    if (
      !novoProf.nome.trim() ||
      !novoProf.registroProfissional.trim() ||
      novoProf.condicoesIds.length === 0
    ) {
      toast.warning("Preencha nome, registro e pelo menos uma especialidade.");
      return;
    }

    setSalvandoProf(true);
    try {
      await cadastrar("/api/profissionais", novoProf);
      toast.success("Profissional indicado com sucesso!");
      setModalIndicarAberto(false);
      setNovoProf({ nome: "", registroProfissional: "", condicoesIds: [] });
      carregarDados();
    } catch (erro) {
      console.error(erro);
      toast.error(
        erro?.response?.data?.message || "Erro ao cadastrar profissional."
      );
    } finally {
      setSalvandoProf(false);
    }
  }

  function handleSair() {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col font-sans">
      {/* Cabeçalho integrado */}
      <header className="bg-white border-b border-[#EBE5E5] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xl font-bold tracking-tight text-[#844A59]"
            >
              BemVi
            </Link>
            <span className="text-xs text-gray-300 hidden sm:inline">|</span>
            <span className="text-xs font-medium text-gray-600 hidden sm:inline">
              Comunidade & Rede de Apoio
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setModalIndicarAberto(true)}
              className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl"
            >
              + Indicar Profissional
            </button>
            <button
              onClick={handleSair}
              className="btn btn-sm btn-ghost text-gray-600 rounded-xl"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Layout Principal em 3 Colunas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* COLUNA 1 (Esquerda - 3 cols): Perfil, Filhos e Filtros */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Card Meu Perfil & Meus Filhos */}
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#844A59] bg-[#844A59]/10 px-2.5 py-0.5 rounded-full">
                Meu Espaço
              </span>
              {maeLogada?.modoAnonimo && (
                <span className="text-[11px] text-gray-500">Anônimo</span>
              )}
            </div>

            <h2 className="text-base font-bold text-gray-900 mt-3 truncate">
              {maeLogada?.nome || userEmail || "Mãe Cuidadora"}
            </h2>
            {maeLogada?.email && (
              <p className="text-xs text-gray-500 truncate">
                {maeLogada.email}
              </p>
            )}

            {/* Filtro por Filho */}
            <div className="mt-4">
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Filtrar por necessidades do filho
              </label>
              <select
                value={filhoSelecionadoId}
                onChange={(e) => setFilhoSelecionadoId(e.target.value)}
                className="select select-bordered select-sm w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
              >
                <option value="">Todos os relatos e especialistas</option>
                {meusFilhos.map((filho, idx) => {
                  const listaConds =
                    filho.condicoes?.map((c) => c.nome).join(", ") ||
                    "Sem condições";
                  return (
                    <option key={filho.id} value={filho.id}>
                      Filho #{idx + 1} ({filho.idade} anos) — {listaConds}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Atalho direto para o Perfil (onde ficam dados e filhos) */}
            {maeLogada?.id && (
              <div className="pt-4 mt-4 border-t border-[#EBE5E5]">
                <Link
                  to={`/mae-form/${maeLogada.id}`}
                  className="btn btn-sm btn-outline border-[#844A59] text-[#844A59] hover:bg-[#844A59] hover:text-white rounded-xl w-full"
                >
                  Meu Perfil
                </Link>
              </div>
            )}
          </div>

          {/* Card Filtros da Comunidade */}
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-gray-900">Filtrar Feed</h3>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Buscar por palavra ou profissional
              </label>
              <input
                type="text"
                placeholder="Ex: acolhimento, Dra. Mariana..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="input input-bordered input-sm w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Condição / Especialidade
              </label>
              <select
                value={condicaoSelecionada}
                onChange={(e) => setCondicaoSelecionada(e.target.value)}
                className="select select-bordered select-sm w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
              >
                <option value="">Todas as condições</option>
                {condicoes.map((cond) => (
                  <option key={cond.id} value={cond.id}>
                    {cond.nome}
                  </option>
                ))}
              </select>
            </div>

            {(busca || condicaoSelecionada || filhoSelecionadoId) && (
              <button
                onClick={() => {
                  setBusca("");
                  setCondicaoSelecionada("");
                  setFilhoSelecionadoId("");
                }}
                className="btn btn-xs btn-ghost text-[#844A59] w-full"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </aside>

        {/* COLUNA 2 (Centro - 6 cols): Feed de Relatos & Caixa de Publicação */}
        <section className="lg:col-span-6 space-y-5">
          {/* Caixa de Publicação Rápida */}
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-gray-900">
                Compartilhar experiência com a rede
              </h2>
              <span className="text-[11px] text-gray-500">
                Postando como:{" "}
                <strong className="text-gray-700">
                  {novoRelato.anonimo
                    ? "Mãe atípica"
                    : maeLogada?.nome || "Mãe cuidadora"}
                </strong>
              </span>
            </div>

            <form onSubmit={handlePublicarRelato} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <select
                    value={novoRelato.profissionalId}
                    onChange={(e) =>
                      setNovoRelato({
                        ...novoRelato,
                        profissionalId: e.target.value,
                      })
                    }
                    className="select select-bordered select-sm w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
                  >
                    <option value="">Selecione o especialista...</option>
                    {profissionais.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome} ({p.registroProfissional})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    value={novoRelato.nota}
                    onChange={(e) =>
                      setNovoRelato({
                        ...novoRelato,
                        nota: Number(e.target.value),
                      })
                    }
                    className="select select-bordered select-sm w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs"
                  >
                    <option value={5}>★★★★★ (5)</option>
                    <option value={4}>★★★★☆ (4)</option>
                    <option value={3}>★★★☆☆ (3)</option>
                    <option value={2}>★★☆☆☆ (2)</option>
                    <option value={1}>★☆☆☆☆ (1)</option>
                  </select>
                </div>
              </div>

              <textarea
                rows={3}
                placeholder="Como foi o atendimento? Seu relato ajuda outras mães a encontrarem profissionais acolhedores..."
                value={novoRelato.comentario}
                onChange={(e) =>
                  setNovoRelato({ ...novoRelato, comentario: e.target.value })
                }
                className="textarea textarea-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-xs leading-relaxed"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                  <input
                    type="checkbox"
                    checked={novoRelato.anonimo}
                    onChange={(e) =>
                      setNovoRelato({
                        ...novoRelato,
                        anonimo: e.target.checked,
                      })
                    }
                    className="checkbox checkbox-xs accent-[#844A59]"
                  />
                  Publicar como &ldquo;Mãe atípica&rdquo; (anônimo)
                </label>

                <button
                  type="submit"
                  disabled={publicandoRelato}
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl px-5"
                >
                  {publicandoRelato ? "Publicando..." : "Publicar Relato"}
                </button>
              </div>
            </form>
          </div>

          {/* Cabeçalho do Feed */}
          <div className="flex items-center justify-between px-1">
            <h1 className="text-base font-bold text-gray-900">
              Feed de Relatos da Comunidade
            </h1>
            <span className="text-xs text-gray-500">
              {relatosFiltrados.length} relato(s)
            </span>
          </div>

          {/* Lista de Posts do Feed */}
          {carregando ? (
            <div className="bg-white border border-[#EBE5E5] rounded-2xl p-10 text-center text-sm text-gray-500">
              Carregando relatos da comunidade...
            </div>
          ) : relatosFiltrados.length === 0 ? (
            <div className="bg-white border border-[#EBE5E5] rounded-2xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-gray-700">
                Ainda não há relatos para os filtros selecionados.
              </p>
              <p className="text-xs text-gray-500">
                Seja a primeira a compartilhar sua experiência usando a caixa
                acima!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {relatosFiltrados.map((rel, index) => {
                const relKey = rel.id || index;
                const profId = String(
                  rel.profissional?.id || rel.profissionalId || ""
                );
                const prof = rel.profissional || mapaProfissionais[profId];
                const autor = resolverAutorRelato(rel);
                const apoiado = apoiosIds.includes(relKey);
                const listaComentarios = comentariosFeed[String(rel.id)] || [];
                const aberto = !!comentariosAbertos[relKey];
                const salvandoComent = !!enviandoComentario[String(rel.id)];

                return (
                  <article
                    key={relKey}
                    className="bg-white border border-[#EBE5E5] rounded-2xl p-5 shadow-xs space-y-3.5"
                  >
                    {/* Topo do Post: Autora e Nota */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#844A59]/15 text-[#844A59] flex items-center justify-center font-bold text-xs">
                          {autor.iniciais}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {autor.nome}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            Avaliou{" "}
                            <span className="font-semibold text-[#844A59]">
                              {prof?.nome || "Especialista da rede"}
                            </span>
                            {prof?.registroProfissional
                              ? ` • ${prof.registroProfissional}`
                              : ""}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-semibold text-amber-500 tracking-tight">
                        {renderEstrelas(rel.nota)}
                      </span>
                    </div>

                    {/* Corpo do Relato */}
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {rel.comentario}
                    </p>

                    {/* Tags de Condições do Especialista */}
                    {prof?.condicoes?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {prof.condicoes.map((c) => (
                          <span
                            key={c.id}
                            className="text-[11px] font-medium bg-[#FAF7F6] border border-[#EBE5E5] text-[#844A59] px-2.5 py-0.5 rounded-full"
                          >
                            {c.nome}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Barra de Ações do Post */}
                    <div className="pt-2.5 border-t border-[#EBE5E5] flex items-center gap-4 text-xs">
                      <button
                        type="button"
                        onClick={() => toggleApoio(relKey)}
                        className={`font-medium transition cursor-pointer ${
                          apoiado
                            ? "text-[#844A59] font-semibold"
                            : "text-gray-500 hover:text-[#844A59]"
                        }`}
                      >
                        {apoiado ? "♥ Apoiado (1)" : "♡ Apoiar relato"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setComentariosAbertos((prev) => ({
                            ...prev,
                            [relKey]: !prev[relKey],
                          }))
                        }
                        className="text-gray-500 hover:text-[#844A59] font-medium transition cursor-pointer"
                      >
                        Acolher / Comentar ({listaComentarios.length})
                      </button>
                    </div>

                    {/* Área de Comentários / Acolhimento */}
                    {aberto && (
                      <div className="bg-[#FAF7F6] rounded-xl p-3 space-y-2.5">
                        {listaComentarios.map((com, idx) => (
                          <div
                            key={com.id || idx}
                            className="text-xs space-y-0.5"
                          >
                            <span className="font-semibold text-gray-800">
                              {resolverAutorComentario(com)}:{" "}
                            </span>
                            <span className="text-gray-600">{com.texto}</span>
                          </div>
                        ))}

                        <form
                          onSubmit={(e) =>
                            handleAdicionarComentarioFeed(rel.id, e)
                          }
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            placeholder="Escreva uma mensagem de apoio..."
                            value={textoComentario[rel.id] || ""}
                            onChange={(e) =>
                              setTextoComentario((prev) => ({
                                ...prev,
                                [rel.id]: e.target.value,
                              }))
                            }
                            className="input input-bordered input-xs flex-1 bg-white text-xs"
                          />
                          <button
                            type="submit"
                            disabled={salvandoComent}
                            className="btn btn-xs bg-[#844A59] text-white border-none"
                          >
                            {salvandoComent ? "..." : "Enviar"}
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* COLUNA 3 (Direita - 3 cols): Especialistas Recomendados */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-[#EBE5E5] rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">
                Especialistas na Rede
              </h3>
              <span className="text-[11px] text-gray-400">
                {profissionaisFiltrados.length}
              </span>
            </div>

            {profissionaisFiltrados.length === 0 ? (
              <p className="text-xs text-gray-500">
                Nenhum especialista encontrado.
              </p>
            ) : (
              <div className="space-y-3">
                {profissionaisFiltrados.map((prof) => {
                  const stats = mediaNotas(prof.id);
                  return (
                    <div
                      key={prof.id}
                      className="p-3 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5] space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-gray-900">
                          {prof.nome}
                        </p>
                        {stats && (
                          <span className="text-[11px] font-semibold text-amber-600 shrink-0">
                            ★ {stats.media}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-gray-500">
                        {prof.registroProfissional}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {(prof.condicoes || []).map((c) => (
                          <span
                            key={c.id}
                            className="text-[10px] bg-white border border-[#EBE5E5] text-[#844A59] px-2 py-0.5 rounded-full"
                          >
                            {c.nome}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setNovoRelato((prev) => ({
                            ...prev,
                            profissionalId: String(prof.id),
                          }));
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-[11px] font-semibold text-[#844A59] hover:underline pt-1 block cursor-pointer"
                      >
                        + Avaliar este profissional
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* Assistente de IA flutuante */}
      <ChatAgenteBemVi
        maeLogada={maeLogada}
        filhoSelecionado={filhoSelecionado}
        condicaoSelecionadaNome={condicaoSelecionadaNome}
        onSelecionarProfissionalParaRelato={(profId) => {
          setNovoRelato((prev) => ({
            ...prev,
            profissionalId: String(profId),
          }));
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Modal: Indicar Profissional */}
      {modalIndicarAberto && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900">
              Indicar Profissional
            </h3>

            <form onSubmit={handleIndicarProfissional} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Nome completo *
                </label>
                <input
                  type="text"
                  required
                  value={novoProf.nome}
                  onChange={(e) =>
                    setNovoProf({ ...novoProf, nome: e.target.value })
                  }
                  className="input input-bordered input-sm w-full bg-[#FAF7F6]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Registro Profissional (CRP, CRM, CRFa...) *
                </label>
                <input
                  type="text"
                  required
                  value={novoProf.registroProfissional}
                  onChange={(e) =>
                    setNovoProf({
                      ...novoProf,
                      registroProfissional: e.target.value,
                    })
                  }
                  className="input input-bordered input-sm w-full bg-[#FAF7F6]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Condições atendidas *
                </label>
                <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-2 bg-[#FAF7F6] rounded-xl border border-[#EBE5E5]">
                  {condicoes.length === 0 ? (
                    <span className="text-xs text-gray-400">
                      Nenhuma condição cadastrada no banco.
                    </span>
                  ) : (
                    condicoes.map((cond) => {
                      const marcada = novoProf.condicoesIds.includes(cond.id);
                      return (
                        <button
                          type="button"
                          key={cond.id}
                          onClick={() => toggleCondicaoNovoProf(cond.id)}
                          className={`text-xs px-2.5 py-1 rounded-full border transition ${
                            marcada
                              ? "bg-[#844A59] text-white border-[#844A59]"
                              : "bg-white text-gray-700 border-[#EBE5E5]"
                          }`}
                        >
                          {cond.nome}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalIndicarAberto(false)}
                  className="btn btn-sm btn-ghost"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvandoProf}
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none"
                >
                  {salvandoProf ? "Salvando..." : "Salvar Indicação"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}