import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import {
  atualizar,
  buscarPorId,
  cadastrar,
  listar,
} from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_PROFISSIONAL } from "../service/profissionalService";

export default function ProfissionalForm() {
  const { idProfissional } = useParams();
  const navigate = useNavigate();

  const perfil = localStorage.getItem("perfil");
  const destinoRetorno =
    perfil === "ROLE_ADMIN" ? "/profissional-admin" : "/area-mae";

  const [condicoesDisponiveis, setCondicoesDisponiveis] = useState([]);
  const [profissional, setProfissional] = useState({
    id: null,
    nome: "",
    registroProfissional: "",
    condicoesIds: [],
  });

  useEffect(() => {
    carregarCondicoes();
    if (idProfissional) {
      carregarProfissional();
    }
  }, [idProfissional]);

  async function carregarCondicoes() {
    try {
      const lista = await listar("/api/condicoes");
      setCondicoesDisponiveis(Array.isArray(lista) ? lista : []);
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar especialidades/condições.");
    }
  }

  async function carregarProfissional() {
    try {
      const data = await buscarPorId(
        MAPPING_CONTROLLER_PROFISSIONAL,
        idProfissional
      );
      setProfissional({
        id: data.id,
        nome: data.nome ?? "",
        registroProfissional: data.registroProfissional ?? "",
        condicoesIds: (data.condicoes || []).map((c) => c.id),
      });
    } catch (erro) {
      toast.error("Erro ao carregar profissional.");
    }
  }

  function toggleCondicao(condId) {
    setProfissional((prev) => {
      const existe = prev.condicoesIds.includes(condId);
      return {
        ...prev,
        condicoesIds: existe
          ? prev.condicoesIds.filter((id) => id !== condId)
          : [...prev.condicoesIds, condId],
      };
    });
  }

  async function salvar() {
    if (
      !profissional.nome.trim() ||
      !profissional.registroProfissional.trim() ||
      profissional.condicoesIds.length === 0
    ) {
      toast.warning(
        "Preencha nome, registro profissional e pelo menos uma condição."
      );
      return;
    }

    try {
      if (idProfissional) {
        await atualizar(MAPPING_CONTROLLER_PROFISSIONAL, profissional);
        toast.success("Profissional alterado com sucesso!");
      } else {
        await cadastrar(MAPPING_CONTROLLER_PROFISSIONAL, profissional);
        toast.success("Profissional indicado com sucesso!");
      }
      navigate(destinoRetorno);
    } catch (erro) {
      console.error(erro);
      toast.error(
        erro?.response?.data?.message || "Erro ao salvar profissional."
      );
    }
  }

  return (
    <div>
      <Menu />

      <Breadcrumbs
        items={[
          { label: "Profissional" },
          { label: idProfissional ? "Alterar" : "Indicar" },
        ]}
      />

      <div style={{ marginTop: "40px", marginLeft: "10%", marginRight: "10%" }}>
        <div className="overflow-x-auto shadow-sm bg-white rounded-2xl border border-[#EBE5E5]">
          <div
            className="flex items-center justify-between mb-6"
            style={{ marginTop: "20px", marginLeft: "20px", marginRight: "20px" }}
          >
            <h1 className="text-3xl font-bold text-gray-800">
              {idProfissional ? "Alterar Profissional" : "Indicar Profissional"}
            </h1>
          </div>

          <div className="divider" />

          <div className="overflow-x-auto" style={{ padding: "30px" }}>
            <form>
              <div className="flex flex-col md:flex-row w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="nome">
                      Nome do Profissional *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      maxLength={150}
                      placeholder="Ex: Dra. Mariana Silva"
                      className="input input-bordered w-full"
                      value={profissional.nome}
                      onChange={(e) =>
                        setProfissional({ ...profissional, nome: e.target.value })
                      }
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label
                      className="fieldset-legend"
                      htmlFor="registroProfissional"
                    >
                      Registro Profissional (CRP, CRM, CRFa...) *
                    </label>
                    <input
                      type="text"
                      id="registroProfissional"
                      maxLength={50}
                      placeholder="Ex: CRP 02/12345"
                      className="input input-bordered w-full"
                      value={profissional.registroProfissional}
                      onChange={(e) =>
                        setProfissional({
                          ...profissional,
                          registroProfissional: e.target.value,
                        })
                      }
                    />
                  </fieldset>
                </div>
              </div>

              <div className="flex flex-col w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend">
                      Condições / Especialidades atendidas *
                    </label>
                    <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-[#FAF7F6] border border-[#EBE5E5]">
                      {condicoesDisponiveis.length === 0 ? (
                        <span className="text-xs text-gray-400">
                          Nenhuma condição cadastrada no banco.
                        </span>
                      ) : (
                        condicoesDisponiveis.map((cond) => {
                          const marcada = profissional.condicoesIds.includes(
                            cond.id
                          );
                          return (
                            <button
                              type="button"
                              key={cond.id}
                              onClick={() => toggleCondicao(cond.id)}
                              className={`text-xs px-3 py-1.5 rounded-full border transition cursor-pointer ${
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
                  </fieldset>
                </div>
              </div>

              <div
                className="flex w-full justify-between"
                style={{ marginTop: "40px" }}
              >
                <div style={{ textAlign: "left" }}>
                  <BackButton destino={destinoRetorno} />
                </div>
                <div style={{ textAlign: "right" }}>
                  <SaveButton save={() => salvar()} />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}