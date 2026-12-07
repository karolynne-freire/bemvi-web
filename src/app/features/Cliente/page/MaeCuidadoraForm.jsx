import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { atualizar, buscarPorId, cadastrar } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../service/maeCuidadoraService";
import BackButton from "../../../shared/components/BackButton";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import SaveButton from "../../../shared/components/SaveButton";

export default function MaeCuidadoraForm() {
  const { idMae } = useParams();
  const navigate = useNavigate();

  const [mae, setMae] = useState({
    id: null,
    nome: "",
    email: "",
    senha: "",
    modoAnonimo: false,
  });

  useEffect(() => {
    if (idMae) {
      carregarMae();
    }
  }, [idMae]);

  async function carregarMae() {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_MAE_CUIDADORA, idMae);
      setMae({
        id: data.id,
        nome: data.nome ?? "",
        email: data.email ?? "",
        senha: "",
        modoAnonimo: data.modoAnonimo ?? false,
      });
    } catch (erro) {
      toast.error("Erro ao carregar dados da mãe.");
    }
  }

  async function salvar() {
    try {
      if (idMae) {
        await atualizar(MAPPING_CONTROLLER_MAE_CUIDADORA, mae);
        toast.success("Cadastro atualizado com sucesso!");
      } else {
        await cadastrar(MAPPING_CONTROLLER_MAE_CUIDADORA, mae);
        toast.success("Cadastro realizado com sucesso!");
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
          { label: "Mãe Cuidadora" },
          { label: idMae ? "Alterar" : "Cadastrar" },
        ]}
      />

      <div style={{ marginTop: "40px", marginLeft: "10%", marginRight: "10%" }}>
        <div className="overflow-x-auto shadow-sm bg-white rounded-2xl border border-[#EBE5E5]">
          <div
            className="flex items-center justify-between mb-6"
            style={{ marginTop: "20px", marginLeft: "20px", marginRight: "20px" }}
          >
            <h1 className="text-3xl font-bold text-gray-800">
              {idMae ? "Alterar Perfil" : "Cadastro de Mãe Cuidadora"}
            </h1>
          </div>

          <div className="divider" />

          <div className="overflow-x-auto" style={{ padding: "30px" }}>
            <form>
              <div className="flex flex-col md:flex-row w-full gap-4">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="nome">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      className="input input-bordered w-full"
                      value={mae.nome}
                      onChange={(e) => setMae({ ...mae, nome: e.target.value })}
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="email">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="input input-bordered w-full"
                      value={mae.email}
                      onChange={(e) => setMae({ ...mae, email: e.target.value })}
                    />
                  </fieldset>
                </div>
              </div>

              <div className="flex flex-col md:flex-row w-full gap-4 items-center">
                <div className="card rounded-box grid grow p-4">
                  <fieldset className="fieldset w-full">
                    <label className="fieldset-legend" htmlFor="senha">
                      Senha *
                    </label>
                    <input
                      type="password"
                      id="senha"
                      className="input input-bordered w-full"
                      value={mae.senha}
                      onChange={(e) => setMae({ ...mae, senha: e.target.value })}
                    />
                  </fieldset>
                </div>

                <div className="card rounded-box grid grow p-4">
                  <label className="flex items-center gap-3 cursor-pointer mt-4">
                    <input
                      type="checkbox"
                      className="checkbox accent-[#844A59]"
                      checked={mae.modoAnonimo}
                      onChange={(e) =>
                        setMae({ ...mae, modoAnonimo: e.target.checked })
                      }
                    />
                    <span className="text-sm text-gray-700 font-medium">
                      Ativar modo anônimo por padrão nas publicações
                    </span>
                  </label>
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