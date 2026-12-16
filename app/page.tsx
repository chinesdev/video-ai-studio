'use client';

import { useCallback, useMemo, useState } from "react";
import {
  ReactFlow, Background, Controls, MiniMap, addEdge, useEdgesState, useNodesState,
  type Connection, type Node, type Edge
} from "@xyflow/react";
import { Film, ImagePlus, WandSparkles, Download, Play, Plus, Workflow, Settings2, Video, Upload, Sparkles, CircleHelp } from "lucide-react";

const initialNodes: Node[] = [
  { id: "1", type: "input", position: { x: 80, y: 110 }, data: { label: "Vídeo de referência", detail: "Envie o vídeo com o movimento" }, style: { background: "#171923", color: "#f4f4f5", border: "1px solid #383b49", borderRadius: 14, padding: 16, width: 220 } },
  { id: "2", position: { x: 390, y: 35 }, data: { label: "Imagem do personagem", detail: "Escolha a aparência desejada" }, style: { background: "#171923", color: "#f4f4f5", border: "1px solid #383b49", borderRadius: 14, padding: 16, width: 220 } },
  { id: "3", position: { x: 390, y: 220 }, data: { label: "Prompt de direção", detail: "Descreva o resultado esperado" }, style: { background: "#171923", color: "#f4f4f5", border: "1px solid #383b49", borderRadius: 14, padding: 16, width: 220 } },
  { id: "4", type: "output", position: { x: 720, y: 120 }, data: { label: "Gerar vídeo", detail: "Saída do workflow" }, style: { background: "#25203a", color: "#fff", border: "1px solid #805ad5", borderRadius: 14, padding: 16, width: 220 } }
];
const initialEdges: Edge[] = [
  { id: "e1-4", source: "1", target: "4", animated: true, style: { stroke: "#8b75e8" } },
  { id: "e2-4", source: "2", target: "4", animated: true, style: { stroke: "#8b75e8" } },
  { id: "e3-4", source: "3", target: "4", animated: true, style: { stroke: "#8b75e8" } }
];

export default function Home() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [activeTab, setActiveTab] = useState("editor");
  const [workflowName, setWorkflowName] = useState("Transferência de personagem");
  const [prompt, setPrompt] = useState("Preserve o movimento, a câmera e o ritmo do vídeo original. Aplique a aparência da imagem de referência de forma natural.");
  const [notice, setNotice] = useState("Editor visual pronto para montar seu fluxo.");

  const onConnect = useCallback((connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: true, style: { stroke: "#8b75e8" } }, eds)), [setEdges]);
  const addNode = (label: string, detail: string) => {
    const id = String(Date.now());
    setNodes((nds) => [...nds, {
      id, position: { x: 170 + Math.random() * 360, y: 100 + Math.random() * 260 },
      data: { label, detail },
      style: { background: "#171923", color: "#f4f4f5", border: "1px solid #383b49", borderRadius: 14, padding: 16, width: 220 }
    }]);
    setNotice(`Bloco "${label}" adicionado ao editor.`);
  };
  const loadTemplate = () => {
    setNodes(initialNodes);
    setEdges(initialEdges);
    setWorkflowName("Transferência de personagem");
    setNotice("Fluxo de exemplo carregado. Conecte os blocos como preferir.");
    setActiveTab("editor");
  };
  const onDropFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setNotice(`Arquivo selecionado: ${file.name}. A integração de processamento será adicionada depois.`);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><strong>VÍDEO AI</strong><span>STUDIO</span></div></div>
        <div className="workspace-label">WORKSPACE <span className="online-dot"/></div>
        <button className={`nav-item ${activeTab === "editor" ? "active" : ""}`} onClick={() => setActiveTab("editor")}><Workflow size={18}/> Editor visual</button>
        <button className={`nav-item ${activeTab === "templates" ? "active" : ""}`} onClick={() => setActiveTab("templates")}><Film size={18}/> Fluxos prontos</button>
        <div className="side-divider"/>
        <div className="workspace-label">BIBLIOTECA</div>
        <button className="nav-item" onClick={() => addNode("Entrada de vídeo", "Importe um vídeo de origem")}><Video size={18}/> Vídeos</button>
        <button className="nav-item" onClick={() => addNode("Entrada de imagem", "Importe uma imagem de referência")}><ImagePlus size={18}/> Imagens</button>
        <div className="sidebar-bottom"><div className="avatar">C</div><div><b>Meu workspace</b><small>Acesso privado planejado</small></div><Settings2 size={17}/></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div><div className="eyebrow">ESTÚDIO / {activeTab === "editor" ? "EDITOR" : "MODELOS"}</div><h1>{activeTab === "editor" ? "Editor de workflows" : "Fluxos prontos"}</h1></div>
          <div className="top-actions"><span className="save-state"><span className="online-dot"/> Rascunho local</span><button className="icon-button" title="Ajuda"><CircleHelp size={18}/></button><button className="publish-button" onClick={() => setNotice("A publicação e o processamento por IA serão conectados nas próximas etapas.")}><Sparkles size={16}/> Publicar</button></div>
        </header>

        {activeTab === "templates" ? (
          <div className="template-page">
            <div className="section-intro"><span className="eyebrow">COMECE MAIS RÁPIDO</span><h2>Escolha um workflow</h2><p>Modelos iniciais para organizar seu processo de criação.</p></div>
            <div className="template-grid">
              <button className="template-card" onClick={loadTemplate}><div className="template-icon purple"><WandSparkles/></div><h3>Transferência de personagem</h3><p>Vídeo de movimento + imagem de personagem + prompt.</p><span>ABRIR MODELO →</span></button>
              <button className="template-card" onClick={() => { loadTemplate(); setWorkflowName("Vídeo a partir de imagem"); }}><div className="template-icon blue"><ImagePlus/></div><h3>Imagem para vídeo</h3><p>Estruture uma imagem de referência e instruções de movimento.</p><span>ABRIR MODELO →</span></button>
              <button className="template-card" onClick={() => { loadTemplate(); setWorkflowName("Vídeo a partir de texto"); }}><div className="template-icon pink"><Film/></div><h3>Texto para vídeo</h3><p>Organize prompt, estilo e saída em um fluxo visual.</p><span>ABRIR MODELO →</span></button>
            </div>
          </div>
        ) : (
          <>
            <div className="workflow-toolbar">
              <div><label>NOME DO WORKFLOW</label><input value={workflowName} onChange={(e) => setWorkflowName(e.target.value)} /></div>
              <div className="toolbar-right"><button className="secondary-button" onClick={() => addNode("Novo bloco", "Configure este bloco")}><Plus size={16}/> Adicionar bloco</button><button className="run-button" onClick={() => setNotice("Este é um protótipo visual: o motor de geração de vídeo ainda não está conectado.")}><Play size={15} fill="currentColor"/> Executar</button></div>
            </div>
            <div className="editor-layout">
              <div className="canvas-wrap">
                <div className="canvas-label"><span className="online-dot"/> CANVAS DO WORKFLOW <span className="canvas-hint">Arraste os blocos e conecte os pontos</span></div>
                <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} fitView fitViewOptions={{ padding: 0.25 }}>
                  <Background color="#343746" gap={22} size={1}/>
                  <MiniMap nodeColor="#7661c9" maskColor="rgba(8,9,14,.65)"/>
                  <Controls/>
                </ReactFlow>
              </div>
              <aside className="inspector">
                <div className="inspector-heading"><div><span className="eyebrow">CONFIGURAÇÃO</span><h3>Blocos do fluxo</h3></div><Settings2 size={18}/></div>
                <button className="block-option" onClick={() => addNode("Vídeo de referência", "Envie o vídeo com o movimento")}><span className="block-symbol purple"><Video size={17}/></span><span><b>Vídeo de referência</b><small>Entrada de vídeo</small></span><Plus size={16}/></button>
                <button className="block-option" onClick={() => addNode("Imagem do personagem", "Escolha a aparência desejada")}><span className="block-symbol blue"><ImagePlus size={17}/></span><span><b>Imagem do personagem</b><small>Entrada de imagem</small></span><Plus size={16}/></button>
                <button className="block-option" onClick={() => addNode("Prompt de direção", "Descreva o resultado esperado")}><span className="block-symbol pink"><WandSparkles size={17}/></span><span><b>Prompt de direção</b><small>Texto e instruções</small></span><Plus size={16}/></button>
                <div className="inspector-divider"/>
                <label className="field-label">PROMPT / INSTRUÇÕES</label>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={5}/>
                <label className="field-label upload-label">ARQUIVO DE REFERÊNCIA</label>
                <label className="upload-box"><Upload size={18}/><b>Selecionar arquivo</b><span>Vídeo ou imagem (protótipo)</span><input type="file" accept="video/*,image/*" onChange={onDropFile}/></label>
                <div className="note"><Sparkles size={15}/><span>O editor visual já permite organizar e conectar blocos. A geração real será integrada depois.</span></div>
              </aside>
            </div>
          </>
        )}
        <footer className="statusbar"><span><span className="online-dot"/> {notice}</span><span>VÍDEO AI STUDIO <b>·</b> VERSÃO INICIAL</span></footer>
      </section>
    </main>
  );
}
