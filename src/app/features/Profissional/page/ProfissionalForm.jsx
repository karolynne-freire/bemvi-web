import { useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import { atualizar, buscarPorId, cadastrar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_PROFISSIONAL } from "../service/profissionalService";

export default function ProfissionalForm() {
  const { idProfissional } = useParams();
  const navigate = useNavigate();

  const [profissional, setProfissional] = useState({
    id: null,
    nome: "",
    especialidade: "Terapia Ocupacional",
    cidade: "",
    contato: "",
  });

  useEffect(() => {
    if (idProfissional) {
      carregarProfissional();
    }
  }, [idProfissional]);

  async function carregarProfissional() {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_PROFISSIONAL, idProfissional);
      setProfissional({
        id: data.id,
        nome: data.nome ?? "",
        especialidade: data.especialidade ?? "Terapia Ocupacional",
        cidade: data.cidade ?? "",
        contato: data.contato ?? "",
      });
    } catch (erro) {
      toast.error("Erro ao carregar profissional.");
    }
  }

  async function salvar() {
    try {
      if (idProfissional) {
        await atualizar(MAPPING_CONTROLLER_PROFISSIONAL, profissional);
        toast.success("Profissional alterado com sucesso!");
      } else {
        await cadastrar(MAPPING_CONTROLLER_PROFISSIONAL, profissional);
        toast.success("Profissional indicado com sucesso!");
      }
      navigate("/profissional");
    } catch (erro) {
      toast.error("Erro ao salvar profissional.");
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
                      placeholder="Ex: Dra. Mariana Costa"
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
                    <label className="fieldset-legend" htmlFor="especialidade">
                      Especialidade *
                    </label>
                    <select
                      id="especialidade"
                      className="select select-bordered w-full"
                      value={profissional.especialidade}
                      onChange={(e) =>
                        setProfissional({ ...profissional, especialidade: e.target.value })
                      }
                    >
                      <option value="Terapia Ocupacional">Terapia Ocupacional</option>
                      <option value="Fonoaudiologia">Fonoaudiologia</option>
                      <option value="Psicologia">Psicologia</option>
                      <option value="Neuropediatria">Neuropediatria</option>
                      <option value="Psicopedagogia">Psicopedagogia</option>
                    </select>
                  </fieldset>
                </div>
              </div>

              <div className="flex flex-col md:flex-row w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="cidade">
                      Cidade / Região *
                    </label>
                    <input
                      type="text"
                      id="cidade"
                      maxLength={100}
                      placeholder="Ex: Recife, PE"
                      className="input input-bordered w-full"
                      value={profissional.cidade}
                      onChange={(e) =>
                        setProfissional({ ...profissional, cidade: e.target.value })
                      }
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="contato">
                      Contato (WhatsApp / Telefone)
                    </label>
                    <IMaskInput
                      mask="(00) 0 0000-0000"
                      id="contato"
                      placeholder="(81) 9 0000-0000"
                      value={profissional.contato}
                      onAccept={(value) =>
                        setProfissional({ ...profissional, contato: value })
                      }
                      className="input input-bordered w-full"
                    />
                  </fieldset>
                </div>
              </div>

              <div className="flex w-full justify-between" style={{ marginTop: "40px" }}>
                <div style={{ textAlign: "left" }}>
                  <BackButton destino="/profissional" />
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