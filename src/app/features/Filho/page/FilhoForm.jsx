import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";
import { atualizar, buscarPorId, cadastrar, listar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_FILHO } from "../service/filhoService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../../Cliente/service/maeCuidadoraService";

export default function FilhoForm() {
  const { idFilho } = useParams();
  const navigate = useNavigate();

  const [listaMaes, setListaMaes] = useState([]);
  const [filho, setFilho] = useState({
    id: null,
    nome: "",
    idade: "",
    diagnostico: "",
    idMae: "",
  });

  useEffect(() => {
    carregarMaes();
    if (idFilho) {
      carregarFilho();
    }
  }, [idFilho]);

  async function carregarMaes() {
    try {
      const data = await listar(MAPPING_CONTROLLER_MAE_CUIDADORA);
      setListaMaes(data);
    } catch (erro) {
      toast.error("Erro ao carregar lista de mães.");
    }
  }

  async function carregarFilho() {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_FILHO, idFilho);
      setFilho({
        id: data.id,
        nome: data.nome ?? "",
        idade: data.idade ?? "",
        diagnostico: data.diagnostico ?? "",
        idMae: data.mae?.id ?? "",
      });
    } catch (erro) {
      toast.error("Erro ao carregar dados do filho.");
    }
  }

  async function salvar() {
    const payload = {
      ...filho,
      idade: Number(filho.idade),
      idMae: Number(filho.idMae),
    };

    try {
      if (idFilho) {
        await atualizar(MAPPING_CONTROLLER_FILHO, payload);
        toast.success("Dados atualizados com sucesso!");
      } else {
        await cadastrar(MAPPING_CONTROLLER_FILHO, payload);
        toast.success("Filho cadastrado com sucesso!");
      }
      navigate("/profissional");
    } catch (erro) {
      toast.error("Erro ao salvar cadastro.");
    }
  }

  return (
    <div>
      <Menu />
      <Breadcrumbs
        items={[
          { label: "Filho" },
          { label: idFilho ? "Alterar" : "Cadastrar" },
        ]}
      />

      <div style={{ marginTop: "40px", marginLeft: "10%", marginRight: "10%" }}>
        <div className="overflow-x-auto shadow-sm bg-white rounded-2xl border border-[#EBE5E5]">
          <div
            className="flex items-center justify-between mb-6"
            style={{ marginTop: "20px", marginLeft: "20px", marginRight: "20px" }}
          >
            <h1 className="text-3xl font-bold text-gray-800">
              {idFilho ? "Alterar Dados do Filho" : "Cadastrar Filho"}
            </h1>
          </div>

          <div className="divider" />

          <div className="overflow-x-auto" style={{ padding: "30px" }}>
            <form>
              <div className="flex flex-col md:flex-row w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="nome">
                      Nome *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      className="input input-bordered w-full"
                      value={filho.nome}
                      onChange={(e) => setFilho({ ...filho, nome: e.target.value })}
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="idade">
                      Idade (anos) *
                    </label>
                    <input
                      type="number"
                      id="idade"
                      min="0"
                      className="input input-bordered w-full"
                      value={filho.idade}
                      onChange={(e) => setFilho({ ...filho, idade: e.target.value })}
                    />
                  </fieldset>
                </div>
              </div>

              <div className="flex flex-col md:flex-row w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="diagnostico">
                      Diagnóstico / Condição
                    </label>
                    <input
                      type="text"
                      id="diagnostico"
                      placeholder="Ex: TEA, TDAH, AH/SD"
                      className="input input-bordered w-full"
                      value={filho.diagnostico}
                      onChange={(e) =>
                        setFilho({ ...filho, diagnostico: e.target.value })
                      }
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="idMae">
                      Mãe Cuidadora *
                    </label>
                    <select
                      id="idMae"
                      className="select select-bordered w-full"
                      value={filho.idMae}
                      onChange={(e) => setFilho({ ...filho, idMae: e.target.value })}
                    >
                      <option value="">Selecione...</option>
                      {listaMaes.map((mae) => (
                        <option key={mae.id} value={mae.id}>
                          {mae.nome}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                </div>
              </div>

              <div className="flex w-full justify-between" style={{ marginTop: "40px" }}>
                <BackButton destino="/profissional" />
                <SaveButton save={() => salvar()} />
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}