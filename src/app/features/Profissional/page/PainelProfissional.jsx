// src/app/features/Profissional/page/PainelProfissional.jsx
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import { listar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_PROFISSIONAL } from "../service/profissionalService";
import { MAPPING_CONTROLLER_RELATO_AVALIACAO } from "../service/relatoAvaliacaoService";

export default function PainelProfissional() {
  const [profissionais, setProfissionais] = useState([]);
  const [profissionalAtual, setProfissionalAtual] = useState(null);
  const [minhasAvaliacoes, setMinhasAvaliacoes] = useState([]);

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const [profsData, avaliacoesData] = await Promise.all([
        listar(MAPPING_CONTROLLER_PROFISSIONAL),
        listar(MAPPING_CONTROLLER_RELATO_AVALIACAO),
      ]);

      setProfissionais(profsData);
      if (profsData.length > 0) {
        selecionarProfissional(profsData[0], avaliacoesData);
      }
    } catch (erro) {
      toast.error("Erro ao carregar suas avaliações.");
    }
  }

  function selecionarProfissional(prof, todasAvaliacoes) {
    setProfissionalAtual(prof);
    const filtradas = todasAvaliacoes.filter(
      (av) => av.profissionalId === prof.id,
    );
    setMinhasAvaliacoes(filtradas);
  }

  async function handleTrocarProfissional(id) {
    const encontrado = profissionais.find((p) => String(p.id) === String(id));
    if (!encontrado) return;
    const todasAvaliacoes = await listar(MAPPING_CONTROLLER_RELATO_AVALIACAO);
    selecionarProfissional(encontrado, todasAvaliacoes);
  }

  const mediaNota =
    minhasAvaliacoes.length > 0
      ? minhasAvaliacoes.reduce((acc, a) => acc + (a.nota || 5), 0) /
        minhasAvaliacoes.length
      : 5.0;

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col">
      <Menu />

      <main className="max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 flex-1 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[11px] font-semibold bg-[#844A59]/10 text-[#844A59] px-2.5 py-0.5 rounded-full">
              Portal do Especialista
            </span>
            <h1 className="text-2xl font-bold text-gray-900 mt-2">
              {profissionalAtual
                ? profissionalAtual.nome
                : "Meu Perfil Profissional"}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {profissionalAtual?.registroProfissional ||
                "Acompanhe os depoimentos das famílias atendidas"}
            </p>
          </div>

          {profissionais.length > 1 && (
            <select
              value={profissionalAtual?.id || ""}
              onChange={(e) => handleTrocarProfissional(e.target.value)}
              className="select select-bordered select-sm bg-[#FAF7F6]"
            >
              {profissionais.map((p) => (
                <option key={p.id} value={p.id}>
                  Visualizar como: {p.nome}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Resumo de Reputação */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5]">
            <p className="text-xs text-gray-400">Avaliação Média</p>
            <p className="text-2xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
              <span className="text-amber-400">★</span> {mediaNota.toFixed(1)} /
              5.0
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5]">
            <p className="text-xs text-gray-400">Total de Relatos Recebidos</p>
            <p className="text-2xl font-bold text-[#844A59] mt-1">
              {minhasAvaliacoes.length}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5]">
            <p className="text-xs text-gray-400">Condições Vinculadas</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {(profissionalAtual?.condicoes || []).map((c) => (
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

        {/* Lista de Avaliações Recebidas */}
        <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] space-y-4">
          <h2 className="text-base font-bold text-gray-900">
            Avaliações e Relatos das Mães ({minhasAvaliacoes.length})
          </h2>

          {minhasAvaliacoes.length === 0 ? (
            <p className="text-sm text-gray-400 italic py-4">
              Você ainda não possui avaliações registradas na plataforma.
            </p>
          ) : (
            <div className="space-y-3">
              {minhasAvaliacoes.map((av) => (
                <div
                  key={av.id}
                  className="p-4 bg-[#FAF7F6] border border-[#EBE5E5] rounded-xl space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-800">
                      {av.maeId ? "Mãe Verificada" : "Mãe da Comunidade"}
                    </span>
                    <span className="text-amber-500 text-xs font-bold">
                      ★ {av.nota ?? 5}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {av.comentario}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
