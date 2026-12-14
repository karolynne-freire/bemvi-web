// src/features/Cliente/components/ChatAgenteBemVi.jsx
import { useEffect, useRef, useState } from "react";
import { cadastrar } from "../../../shared/services/crudService";

export default function ChatAgenteBemVi({
  maeLogada,
  filhoSelecionado,
  condicaoSelecionadaNome,
  onSelecionarProfissionalParaRelato,
}) {
  const [aberto, setAberto] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  const [historico, setHistorico] = useState([
    {
      id: "boas-vindas",
      papel: "agente",
      texto:
        "Olá! Sou o assistente de acolhimento do BemVi. Posso te ajudar a encontrar especialistas na nossa rede em Pernambuco, resumir experiências compartilhadas por outras mães ou tirar dúvidas sobre como navegar por aqui. Como posso ajudar hoje?",
      profissionaisSugeridos: [],
    },
  ]);

  const fimMensagensRef = useRef(null);

  useEffect(() => {
    if (aberto) {
      fimMensagensRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [historico, aberto, enviando]);

  const sugestoesRapidas = [
    "Quais especialistas atendem TEA em PE?",
    "Quais profissionais têm melhores relatos de acolhimento?",
    "Como funciona o modo anônimo nos relatos?",
  ];

  async function enviarMensagem(textoEnviado) {
    const conteudo = (textoEnviado ?? mensagem).trim();
    if (!conteudo || enviando) return;

    const novaMensagemUsuario = {
      id: `user-${Date.now()}`,
      papel: "usuario",
      texto: conteudo,
    };

    const historicoAtualizado = [...historico, novaMensagemUsuario];
    setHistorico(historicoAtualizado);
    setMensagem("");
    setEnviando(true);

    try {
      // Envia apenas o histórico recente e contexto não sensível
      const payload = {
        mensagem: conteudo,
        contexto: {
          primeiroNome: maeLogada?.nome ? maeLogada.nome.split(" ")[0] : null,
          condicaoFiltro: condicaoSelecionadaNome || null,
          condicoesFilho:
            filhoSelecionado?.condicoes?.map((c) => c.nome) || [],
        },
        historico: historicoAtualizado
          .filter((item) => item.id !== "boas-vindas")
          .slice(-8)
          .map((item) => ({
            papel: item.papel,
            texto: item.texto,
          })),
      };

      const respostaApi = await cadastrar("/api/agente/chat", payload);

      const respostaAgente = {
        id: `agente-${Date.now()}`,
        papel: "agente",
        texto:
          respostaApi?.resposta ||
          "Não consegui formular uma resposta agora. Tente reformular sua pergunta.",
        profissionaisSugeridos: Array.isArray(
          respostaApi?.profissionaisSugeridos
        )
          ? respostaApi.profissionaisSugeridos
          : [],
      };

      setHistorico((prev) => [...prev, respostaAgente]);
    } catch (erro) {
      console.error("Erro ao consultar agente BemVi:", erro);
      setHistorico((prev) => [
        ...prev,
        {
          id: `erro-${Date.now()}`,
          papel: "agente",
          texto:
            "No momento estou com instabilidade para consultar a rede. Você ainda pode filtrar especialistas e relatos diretamente pela página.",
          profissionaisSugeridos: [],
        },
      ]);
    } finally {
      setEnviando(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    enviarMensagem();
  }

  function limparConversa() {
    setHistorico([
      {
        id: "boas-vindas",
        papel: "agente",
        texto:
          "Conversa reiniciada! Me conte o que você procura na rede de apoio do BemVi.",
        profissionaisSugeridos: [],
      },
    ]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Janela do Chat */}
      {aberto && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 h-[32rem] max-h-[80vh] bg-white border border-[#EBE5E5] rounded-2xl shadow-xl flex flex-col overflow-hidden">
          {/* Cabeçalho */}
          <div className="bg-[#844A59] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold">
                IA
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">
                  Assistente BemVi
                </h3>
                <p className="text-[11px] text-white/80">
                  Apoio na busca de especialistas e relatos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={limparConversa}
                title="Reiniciar conversa"
                className="btn btn-ghost btn-xs text-white/85 hover:text-white hover:bg-white/10"
              >
                Limpar
              </button>
              <button
                type="button"
                onClick={() => setAberto(false)}
                aria-label="Fechar assistente"
                className="btn btn-ghost btn-xs text-white hover:bg-white/10"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Aviso de escopo */}
          <div className="bg-[#FAF7F6] border-b border-[#EBE5E5] px-3.5 py-1.5 text-[10px] text-gray-500">
            Orientações baseadas na comunidade BemVi. Não substitui avaliação
            médica ou terapêutica.
          </div>

          {/* Área de Mensagens */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAF7F6]/60">
            {historico.map((item) => {
              const ehUsuario = item.papel === "usuario";
              return (
                <div
                  key={item.id}
                  className={`flex flex-col ${
                    ehUsuario ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      ehUsuario
                        ? "bg-[#844A59] text-white rounded-br-xs"
                        : "bg-white border border-[#EBE5E5] text-gray-700 rounded-bl-xs shadow-2xs"
                    }`}
                  >
                    {item.texto}
                  </div>

                  {/* Cards opcionais de especialistas retornados pelo agente */}
                  {!ehUsuario &&
                    item.profissionaisSugeridos?.length > 0 && (
                      <div className="mt-2 w-[85%] space-y-1.5">
                        {item.profissionaisSugeridos.map((prof) => (
                          <div
                            key={prof.id}
                            className="bg-white border border-[#EBE5E5] rounded-xl p-2.5 text-xs flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-bold text-gray-900 truncate">
                                {prof.nome}
                              </p>
                              <p className="text-[11px] text-gray-500 truncate">
                                {prof.registroProfissional}
                              </p>
                            </div>
                            {onSelecionarProfissionalParaRelato && (
                              <button
                                type="button"
                                onClick={() => {
                                  onSelecionarProfissionalParaRelato(prof.id);
                                  setAberto(false);
                                }}
                                className="btn btn-xs bg-[#844A59]/10 hover:bg-[#844A59] text-[#844A59] hover:text-white border-none shrink-0"
                              >
                                Avaliar
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}

            {enviando && (
              <div className="flex items-start">
                <div className="bg-white border border-[#EBE5E5] text-gray-500 rounded-2xl rounded-bl-xs px-3.5 py-2 text-xs">
                  Consultando a rede BemVi...
                </div>
              </div>
            )}

            <div ref={fimMensagensRef} />
          </div>

          {/* Sugestões rápidas no início da conversa */}
          {historico.length === 1 && !enviando && (
            <div className="px-3 py-2 bg-white border-t border-[#EBE5E5] flex flex-wrap gap-1.5">
              {sugestoesRapidas.map((sugestao) => (
                <button
                  key={sugestao}
                  type="button"
                  onClick={() => enviarMensagem(sugestao)}
                  className="text-[11px] text-left bg-[#FAF7F6] hover:bg-[#844A59]/10 text-[#844A59] border border-[#EBE5E5] rounded-full px-2.5 py-1 transition cursor-pointer"
                >
                  {sugestao}
                </button>
              ))}
            </div>
          )}

          {/* Campo de Entrada */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#EBE5E5] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Pergunte sobre especialistas ou relatos..."
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              disabled={enviando}
              className="input input-bordered input-sm flex-1 bg-[#FAF7F6] border-[#EBE5E5] text-xs"
            />
            <button
              type="submit"
              disabled={enviando || !mensagem.trim()}
              className="btn btn-sm bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-xl px-3.5"
            >
              Enviar
            </button>
          </form>
        </div>
      )}

      {/* Botão Flutuante */}
      <button
        type="button"
        onClick={() => setAberto((prev) => !prev)}
        className="btn bg-[#844A59] hover:bg-[#6e3d4a] text-white border-none rounded-full shadow-lg px-4 h-12 flex items-center gap-2"
      >
        <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-[11px] font-bold">
          IA
        </span>
        <span className="text-xs font-semibold">
          {aberto ? "Fechar Assistente" : "Assistente BemVi"}
        </span>
      </button>
    </div>
  );
}