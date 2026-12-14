import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Breadcrumbs from "../../../shared/components/Breadcrumbs";
import CrudActions from "../../../shared/components/CrudActions";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import NewButton from "../../../shared/components/NewButton";
import { buscarPorId, listar, remover } from "../../../shared/services/crudService";
import { MAPPING_CONTROLLER_FILHO } from "../service/filhoService";

function formatarCondicoes(condicoes) {
  if (!Array.isArray(condicoes) || condicoes.length === 0) {
    return "Não informado";
  }
  return condicoes.map((c) => c.nome).join(", ");
}

export default function FilhoPage() {
  const [lista, setLista] = useState([]);
  const navigate = useNavigate();

  const [filhoDetalhe, setFilhoDetalhe] = useState({
    id: null,
    idade: "",
    condicoesTexto: "",
    nomeMae: "",
  });

  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const data = await listar(MAPPING_CONTROLLER_FILHO);
      setLista(data);
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar lista de filhos.");
    }
  }

  function editar(id) {
    navigate(`/filho-form/${id}`);
  }

  async function confirmarRemover(id) {
    if (!confirm("Deseja realmente excluir este registro?")) {
      return;
    }

    try {
      await remover(MAPPING_CONTROLLER_FILHO, id);
      await carregar();
      toast.success("Registro removido com sucesso!");
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao tentar remover o registro.");
    }
  }

  async function detalhar(id) {
    try {
      const data = await buscarPorId(MAPPING_CONTROLLER_FILHO, id);
      setFilhoDetalhe({
        id: data.id,
        idade: data.idade ?? "",
        condicoesTexto: formatarCondicoes(data.condicoes),
        nomeMae: data.mae?.nome ?? "Não vinculada",
      });

      document.getElementById("modal-detalhar-filho").showModal();
    } catch (erro) {
      console.error(erro);
      toast.error("Erro ao carregar detalhes.");
    }
  }

  return (
    <div>
      <Menu />
      <Breadcrumbs
        items={[
          { label: "Filho" },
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
              Filhos
            </h1>

            <div className="flex items-center gap-2">
              <NewButton destino="/filho-form" />
            </div>
          </div>

          <div className="divider" />

          <div className="overflow-x-auto" style={{ marginTop: "20px", padding: "0 20px 20px" }}>
            <table className="table table-zebra">
              <thead>
                <tr style={{ textAlign: "center" }}>
                  <th>ID</th>
                  <th>Idade</th>
                  <th>Condições / Diagnóstico</th>
                  <th>Mãe Cuidadora</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((filho) => (
                  <tr key={filho.id}>
                    <td style={{ textAlign: "center" }}>#{filho.id}</td>
                    <td style={{ textAlign: "center" }}>{filho.idade} anos</td>
                    <td style={{ textAlign: "center" }}>
                      {formatarCondicoes(filho.condicoes)}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {filho.mae?.nome || "-"}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <CrudActions
                        onEdit={() => editar(filho.id)}
                        onDelete={() => confirmarRemover(filho.id)}
                        onDetail={() => detalhar(filho.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Detalhar */}
      <dialog id="modal-detalhar-filho" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Dados do Filho</h3>
          <div className="divider" />
          <p className="py-2">
            <strong>ID:</strong> #{filhoDetalhe.id}
          </p>
          <p className="py-2">
            <strong>Idade:</strong> {filhoDetalhe.idade} anos
          </p>
          <p className="py-2">
            <strong>Condições:</strong> {filhoDetalhe.condicoesTexto}
          </p>
          <p className="py-2">
            <strong>Mãe Cuidadora:</strong> {filhoDetalhe.nomeMae}
          </p>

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