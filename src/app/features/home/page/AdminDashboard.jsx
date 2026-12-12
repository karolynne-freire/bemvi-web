// src/app/features/home/page/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import { listar, remover } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../../Cliente/service/maeCuidadoraService";
import { MAPPING_CONTROLLER_FILHO } from "../../Filho/service/filhoService";
import { MAPPING_CONTROLLER_CONDICAO } from "../../Profissional/service/condicaoService";
import { MAPPING_CONTROLLER_PROFISSIONAL } from "../../Profissional/service/profissionalService";
import { MAPPING_CONTROLLER_RELATO_AVALIACAO } from "../../Profissional/service/relatoAvaliacaoService";

export default function AdminDashboard() {
  const [totais, setTotais] = useState({
    profissionais: 0,
    maes: 0,
    filhos: 0,
    condicoes: 0,
    avaliacoes: 0,
  });
  const [avaliacoes, setAvaliacoes] = useState([]);

  useEffect(() => {
    carregarResumo();
  }, []);

  async function carregarResumo() {
    try {
      const [profs, maes, filhos, conds, avals] = await Promise.all([
        listar(MAPPING_CONTROLLER_PROFISSIONAL),
        listar(MAPPING_CONTROLLER_MAE_CUIDADORA),
        listar(MAPPING_CONTROLLER_FILHO),
        listar(MAPPING_CONTROLLER_CONDICAO),
        listar(MAPPING_CONTROLLER_RELATO_AVALIACAO),
      ]);

      setTotais({
        profissionais: profs.length,
        maes: maes.length,
        filhos: filhos.length,
        condicoes: conds.length,
        avaliacoes: avals.length,
      });
      setAvaliacoes(avals);
    } catch (erro) {
      toast.error("Erro ao carregar resumo administrativo.");
    }
  }

  async function removerAvaliacao(id) {
    if (!confirm("Remover esta avaliação da plataforma?")) return;
    try {
      await remover(MAPPING_CONTROLLER_RELATO_AVALIACAO, id);
      toast.success("Avaliação removida!");
      carregarResumo();
    } catch (erro) {
      toast.error("Erro ao remover avaliação.");
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F6] text-gray-800 flex flex-col">
      <Menu />

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex-1 space-y-8">
        <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5] shadow-xs">
          <span className="text-[11px] font-semibold bg-[#844A59]/10 text-[#844A59] px-2.5 py-0.5 rounded-full">
            Administração Geral
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">
            Controle da Plataforma BemVi
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Gerencie especialistas, cadastros de mães, filhos e modere
            avaliações da comunidade.
          </p>
        </div>

        {/* Cards de Atalho para os CRUDs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] flex flex-col justify-between">
            <div>
              <p className="text-xs text-gray-400">Especialistas Cadastrados</p>
              <p className="text-3xl font-bold text-[#844A59] mt-1">
                {totais.profissionais}
              </p>
            </div>
            <Link
              to="/profissional-admin"
              className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none mt-4"
            >
              Gerenciar Especialistas
            </Link>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] flex flex-col justify-between">
            <div>
              <p className="text-xs text-gray-400">Mães Cuidadoras</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {totais.maes}
              </p>
            </div>
            <Link
              to="/mae"
              className="btn btn-sm btn-outline border-[#844A59] text-[#844A59] mt-4"
            >
              Gerenciar Mães
            </Link>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] flex flex-col justify-between">
            <div>
              <p className="text-xs text-gray-400">Crianças / Filhos</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {totais.filhos}
              </p>
            </div>
            <Link
              to="/filho"
              className="btn btn-sm btn-outline border-[#844A59] text-[#844A59] mt-4"
            >
              Gerenciar Filhos
            </Link>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE5E5] flex flex-col justify-between">
            <div>
              <p className="text-xs text-gray-400">Avaliações Publicadas</p>
              <p className="text-3xl font-bold text-amber-500 mt-1">
                {totais.avaliacoes}
              </p>
            </div>
            <span className="text-xs text-gray-400 mt-4">
              Moderação ativa abaixo
            </span>
          </div>
        </div>

        {/* Tabela de Moderação de Avaliações */}
        <div className="bg-white p-6 rounded-2xl border border-[#EBE5E5]">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Moderação de Avaliações e Relatos
          </h2>
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>Profissional</th>
                  <th>Nota</th>
                  <th>Comentário</th>
                  <th className="text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {avaliacoes.map((av) => (
                  <tr key={av.id}>
                    <td className="font-medium">
                      {av.profissional?.nome || `ID #${av.profissionalId}`}
                    </td>
                    <td className="text-amber-500 font-bold">★ {av.nota}</td>
                    <td className="max-w-md truncate">{av.comentario}</td>
                    <td className="text-center">
                      <button
                        type="button"
                        onClick={() => removerAvaliacao(av.id)}
                        className="btn btn-xs btn-error text-white"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
