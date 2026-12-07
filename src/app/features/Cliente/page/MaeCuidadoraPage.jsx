import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import CrudActions from "../../../shared/components/CrudActions";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import NewButton from "../../../shared/components/NewButton";
import { buscarPorId, listar, remover } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_MAE_CUIDADORA } from "../service/maeCuidadoraService";

export default function MaeCuidadoraPage() {
  const [lista, setLista] = useState([]);
  const navigate = useNavigate();

  const [maeDetalhe, setMaeDetalhe] = useState({
    id: null,
    nome: "",
    email: "",
    modoAnonimo: false,
    filhos: [],
  });

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const data = await listar(MAPPING_CONTROLLER_MAE_CUIDADORA);
      setLista(data);
    } catch (erro) {
      toast.error("Erro ao carregar mães cuidadoras.");
    }
  }

  function editar(id) {
    navigate(`/mae-form/${id}`);
  }

  async function confirmarRemover(id) {
    if (!confirm("Deseja realmente excluir este cadastro?")) {
      return;
    }

    try {
      await remover(MAPPING_CONTROLLER_MAE_CUIDADORA, id);
      await carregar();
      toast.success("Cadastro removido com sucesso!");
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao tentar remover o cadastro.");
    }
  }

  async function detalhar(id) {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_MAE_CUIDADORA, id);
      setMaeDetalhe({
        id: data.id,
        nome: data.nome ?? "",
        email: data.email ?? "",
        modoAnonimo: data.modoAnonimo ?? false,
        filhos: data.filhos ?? [],
      });

      document.getElementById("modal-detalhar-mae").showModal();
    } catch (erro) {
      toast.error("Erro ao carregar detalhes da mãe.");
    }
  }

  return (
    <div>
      <Menu />
      <Breadcrumbs
        items={[
          { label: "Mãe Cuidadora" },
          { label: "Listar" },
        ]}
      />

      <div style={{ marginTop: "40px", marginLeft: "10%", marginRight: "10%" }}>
        <div className="overflow-x-auto shadow-sm bg-white rounded-2xl border border-[#EBE5E5]">
          <div
            className="flex items-center justify-between mb-6"
            style={{ marginTop: "20px", marginLeft: "20px", marginRight: "20px" }}
          >
            <h1 className="text-3xl font-bold text-gray-800">
              Mães Cuidadoras
            </h1>

            <div className="flex items-center gap-2">
              <NewButton destino="/mae-form" />
            </div>
          </div>

          <div className="divider" />

          <div className="overflow-x-auto" style={{ marginTop: "20px", padding: "0 20px 20px" }}>
            <table className="table table-zebra">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Modo Anônimo</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((mae) => (
                  <tr key={mae.id}>
                    <td style={{ width: "40%" }}>{mae.nome}</td>
                    <td style={{ textAlign: "center" }}>{mae.email}</td>
                    <td style={{ textAlign: "center" }}>
                      {mae.modoAnonimo ? (
                        <span className="badge badge-ghost text-xs">Ativado</span>
                      ) : (
                        <span className="badge badge-outline text-xs">Público</span>
                      )}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <CrudActions
                        onEdit={() => editar(mae.id)}
                        onDelete={() => confirmarRemover(mae.id)}
                        onDetail={() => detalhar(mae.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Detalhar (Padrão ClientePage.jsx) */}
      <dialog id="modal-detalhar-mae" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Dados da Mãe Cuidadora</h3>
          <div className="divider" />
          <p className="py-2">
            <strong>Nome:</strong> {maeDetalhe.nome}
          </p>
          <p className="py-2">
            <strong>E-mail:</strong> {maeDetalhe.email}
          </p>
          <p className="py-2">
            <strong>Modo Anônimo:</strong> {maeDetalhe.modoAnonimo ? "Sim" : "Não"}
          </p>
          <div className="py-2">
            <strong>Filhos cadastrados:</strong>
            {maeDetalhe.filhos && maeDetalhe.filhos.length > 0 ? (
              <ul className="list-disc list-inside mt-1 text-sm text-gray-700">
                {maeDetalhe.filhos.map((f) => (
                  <li key={f.id}>
                    {f.nome} ({f.idade} anos) {f.diagnostico ? `- ${f.diagnostico}` : ""}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-gray-500 text-sm ml-1">Nenhum filho vinculado</span>
            )}
          </div>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Fechar</button>
            </form>
          </div>
        </div>
      </dialog>

      <Footer />
    </div>
  );
}