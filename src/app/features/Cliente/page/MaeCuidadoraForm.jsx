// src/app/features/Cliente/page/MaeCuidadoraForm.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import { api } from "../../../shared/services/api";
import {
  atualizar,
  buscarPorId,
  cadastrar,
  listar,
  remover,
} from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../service/maeCuidadoraService";

export default function MaeCuidadoraForm() {
  const { idMae: id } = useParams();
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(false);
  const [mae, setMae] = useState({
    nome: "",
    email: "",
    senha: "",
    modoAnonimo: true,
  });

  // Estados para gerenciamento de filhos dentro do perfil
  const [filhos, setFilhos] = useState([]);
  const [condicoes, setCondicoes] = useState([]);
  const [exibirFormFilho, setExibirFormFilho] = useState(false);
  const [filhoEmEdicaoId, setFilhoEmEdicaoId] = useState(null);
  const [salvandoFilho, setSalvandoFilho] = useState(false);
  const [novoFilho, setNovoFilho] = useState({
    idade: "",
    condicoesIds: [],
  });

  useEffect(() => {
    if (id) {
      carregarDadosPerfil(id);
    }
  }, [id]);

  async function carregarDadosPerfil(maeId) {
    try {
      const [dadosMae, listaCondicoes, listaFilhos] = await Promise.all([
        buscarPorId(MAPPING_CONTROLLER_MAE_CUIDADORA, maeId),
        listar("/api/condicoes").catch(() => []),
        listar("/api/filhos").catch(() => []),
      ]);

      if (dadosMae) {
        setMae({
          nome: dadosMae.nome || "",
          email: dadosMae.email || "",
          senha: "",
          modoAnonimo: dadosMae.modoAnonimo ?? true,
        });

        const filhosDaMae =
          Array.isArray(dadosMae.filhos) && dadosMae.filhos.length > 0
            ? dadosMae.filhos
            : (Array.isArray(listaFilhos) ? listaFilhos : []).filter(
                (f) => String(f.mae?.id) === String(maeId)
              );

        setFilhos(filhosDaMae);
      }

      setCondicoes(Array.isArray(listaCondicoes) ? listaCondicoes : []);
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar dados do perfil.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!mae.nome.trim() || !mae.email.trim()) {
      toast.warning("Preencha nome e e-mail.");
      return;
    }

    if (!id && !mae.senha.trim()) {
      toast.warning("Informe uma senha para criar sua conta.");
      return;
    }

    setCarregando(true);

    try {
      if (id) {
        await atualizar(MAPPING_CONTROLLER_MAE_CUIDADORA, {
          id: Number(id),
          nome: mae.nome,
          email: mae.email,
          modoAnonimo: mae.modoAnonimo,
        });
        toast.success("Perfil atualizado com sucesso!");
        navigate("/area-mae");
        return;
      }

      await api.post("/auth/register", {
        email: mae.email,
        senha: mae.senha,
        perfil: "ROLE_MAE_CUIDADORA",
      });

      const authResponse = await api.post("/auth/login", {
        email: mae.email,
        senha: mae.senha,
      });

      if (authResponse.data?.token) {
        localStorage.setItem("token", authResponse.data.token);
      }
      localStorage.setItem("userEmail", mae.email);

      await cadastrar(MAPPING_CONTROLLER_MAE_CUIDADORA, {
        nome: mae.nome,
        email: mae.email,
        modoAnonimo: mae.modoAnonimo,
      });

      toast.success("Cadastro realizado com sucesso! Bem-vinda ao BemVi.");
      navigate("/area-mae");
    } catch (erro) {
      console.error(erro);
      const mensagemBackend =
        erro?.response?.data?.message ||
        erro?.response?.data?.erro ||
        "Erro ao salvar cadastro. Verifique os dados e tente novamente.";
      toast.error(mensagemBackend);
    } finally {
      setCarregando(false);
    }
  }

  function abrirNovoFilho() {
    setFilhoEmEdicaoId(null);
    setNovoFilho({ idade: "", condicoesIds: [] });
    setExibirFormFilho(true);
  }

  function abrirEdicaoFilho(filho) {
    setFilhoEmEdicaoId(filho.id);
    setNovoFilho({
      idade: filho.idade ?? "",
      condicoesIds: (filho.condicoes || []).map((c) => c.id),
    });
    setExibirFormFilho(true);
  }

  function toggleCondicaoFilho(condId) {
    setNovoFilho((prev) => {
      const existe = prev.condicoesIds.includes(condId);
      return {
        ...prev,
        condicoesIds: existe
          ? prev.condicoesIds.filter((c) => c !== condId)
          : [...prev.condicoesIds, condId],
      };
    });
  }

  async function handleSalvarFilho(e) {
    e.preventDefault();
    if (novoFilho.idade === "" || Number(novoFilho.idade) < 0) {
      toast.warning("Informe a idade do filho.");
      return;
    }

    setSalvandoFilho(true);
    try {
      const payload = {
        idade: Number(novoFilho.idade),
        maeId: Number(id),
        condicoesIds: novoFilho.condicoesIds,
      };

      if (filhoEmEdicaoId) {
        await api.put(`/api/filhos/${filhoEmEdicaoId}`, payload);
        toast.success("Dados do filho atualizados!");
      } else {
        await cadastrar("/api/filhos", payload);
        toast.success("Filho cadastrado com sucesso!");
      }

      setExibirFormFilho(false);
      setFilhoEmEdicaoId(null);
      setNovoFilho({ idade: "", condicoesIds: [] });
      await carregarDadosPerfil(id);
    } catch (erro) {
      console.error(erro);
      toast.error(
        erro?.response?.data?.message || "Erro ao salvar dados do filho."
      );
    } finally {
      setSalvandoFilho(false);
    }
  }

  async function handleRemoverFilho(filhoId) {
    if (!window.confirm("Deseja remover este registro de filho?")) return;
    try {
      await remover("/api/filhos", filhoId);
      toast.success("Registro removido.");
      await carregarDadosPerfil(id);
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao remover filho.")
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col font-sans">
      <Menu />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 space-y-6">
        {/* Card 1: Dados da Mãe Cuidadora */}
        <div className="w-full max-w-lg bg-white border border-[#EBE5E5] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#844A59] bg-[#844A59]/10 px-2.5 py-1 rounded-full">
              Comunidade BemVi
            </span>
            <h1 className="text-2xl font-bold text-gray-900 mt-3">
              {id ? "Meu Perfil" : "Cadastro de Mãe Cuidadora"}
            </h1>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Um espaço seguro para compartilhar experiências, encontrar
              especialistas recomendados e apoiar outras famílias.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Nome completo *
              </label>
              <input
                type="text"
                required
                placeholder="Digite seu nome"
                value={mae.nome}
                onChange={(e) => setMae({ ...mae, nome: e.target.value })}
                className="input input-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                E-mail *
              </label>
              <input
                type="email"
                required
                disabled={Boolean(id)}
                placeholder="seuemail@exemplo.com"
                value={mae.email}
                onChange={(e) => setMae({ ...mae, email: e.target.value })}
                className="input input-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-sm disabled:opacity-60"
              />
            </div>

            {!id && (
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  Senha de acesso *
                </label>
                <input
                  type="password"
                  required
                  placeholder="Crie uma senha segura"
                  value={mae.senha}
                  onChange={(e) => setMae({ ...mae, senha: e.target.value })}
                  className="input input-bordered w-full bg-[#FAF7F6] border-[#EBE5E5] text-sm"
                />
              </div>
            )}

            <div className="p-3.5 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mae.modoAnonimo}
                  onChange={(e) =>
                    setMae({ ...mae, modoAnonimo: e.target.checked })
                  }
                  className="checkbox checkbox-sm accent-[#844A59] mt-0.5"
                />
                <div>
                  <span className="text-xs font-semibold text-gray-800 block">
                    Ativar modo anônimo por padrão
                  </span>
                  <span className="text-[11px] text-gray-500 leading-relaxed block mt-0.5">
                    Quando ativado, seu nome será ocultado como "Mãe atípica"
                    nas publicações da comunidade.
                  </span>
                </div>
              </label>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                type="submit"
                disabled={carregando}
                className="btn bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none flex-1 rounded-xl"
              >
                {carregando
                  ? "Salvando..."
                  : id
                  ? "Salvar Alterações"
                  : "Concluir Cadastro"}
              </button>

              <Link
                to={id ? "/area-mae" : "/login"}
                className="btn btn-ghost rounded-xl text-gray-600"
              >
                {id ? "Voltar ao Feed" : "Cancelar"}
              </Link>
            </div>
          </form>

          {!id && (
            <p className="text-center text-xs text-gray-500 mt-6">
              Já possui uma conta?{" "}
              <Link
                to="/login"
                className="text-[#844A59] font-semibold hover:underline"
              >
                Entrar agora
              </Link>
            </p>
          )}
        </div>

        {/* Card 2: Meus Filhos (exibido dentro do perfil em modo de edição) */}
        {id && (
          <div className="w-full max-w-lg bg-white border border-[#EBE5E5] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Meus Filhos</h2>
                <p className="text-xs text-gray-500">
                  Cadastre a idade e as condições para personalizar as
                  recomendações no feed.
                </p>
              </div>

              {!exibirFormFilho && (
                <button
                  type="button"
                  onClick={abrirNovoFilho}
                  className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl shrink-0"
                >
                  + Cadastrar Filho
                </button>
              )}
            </div>

            {/* Formulário embutido de Filho */}
            {exibirFormFilho && (
              <form
                onSubmit={handleSalvarFilho}
                className="p-4 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5] space-y-3"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#844A59]">
                  {filhoEmEdicaoId ? "Editar Filho" : "Novo Filho"}
                </h3>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Idade (em anos) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    required
                    placeholder="Ex: 6"
                    value={novoFilho.idade}
                    onChange={(e) =>
                      setNovoFilho({ ...novoFilho, idade: e.target.value })
                    }
                    className="input input-bordered input-sm w-full bg-white border-[#EBE5E5] text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Condições / Necessidades
                  </label>
                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-white rounded-xl border border-[#EBE5E5]">
                    {condicoes.length === 0 ? (
                      <span className="text-xs text-gray-400">
                        Nenhuma condição cadastrada.
                      </span>
                    ) : (
                      condicoes.map((cond) => {
                        const marcada = novoFilho.condicoesIds.includes(
                          cond.id
                        );
                        return (
                          <button
                            type="button"
                            key={cond.id}
                            onClick={() => toggleCondicaoFilho(cond.id)}
                            className={`text-xs px-2.5 py-1 rounded-full border transition cursor-pointer ${
                              marcada
                                ? "bg-[#844A59] text-white border-[#844A59]"
                                : "bg-[#FAF7F6] text-gray-700 border-[#EBE5E5]"
                            }`}
                          >
                            {cond.nome}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setExibirFormFilho(false);
                      setFilhoEmEdicaoId(null);
                    }}
                    className="btn btn-xs btn-ghost text-gray-600"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={salvandoFilho}
                    className="btn btn-xs bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none px-4"
                  >
                    {salvandoFilho ? "Salvando..." : "Salvar Filho"}
                  </button>
                </div>
              </form>
            )}

            {/* Lista de Filhos Cadastrados */}
            {filhos.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-4 bg-[#FAF7F6] rounded-xl">
                Nenhum filho cadastrado ainda.
              </p>
            ) : (
              <div className="space-y-2.5">
                {filhos.map((filho, idx) => (
                  <div
                    key={filho.id}
                    className="p-3.5 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5] flex items-center justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-gray-900">
                        Filho #{idx + 1} • {filho.idade} ano(s)
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {(filho.condicoes || []).length > 0 ? (
                          filho.condicoes.map((c) => (
                            <span
                              key={c.id}
                              className="text-[11px] bg-white border border-[#EBE5E5] text-[#844A59] px-2 py-0.5 rounded-full"
                            >
                              {c.nome}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-gray-400">
                            Sem condições vinculadas
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => abrirEdicaoFilho(filho)}
                        className="btn btn-xs btn-ghost text-[#844A59]"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoverFilho(filho.id)}
                        className="btn btn-xs btn-ghost text-red-500"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}