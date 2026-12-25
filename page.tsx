"use client";
import { useState } from "react";

export default function Home() {
  const [mode, setMode] = useState<"temporary"|"library">("temporary");
  const [file, setFile] = useState<File|null>(null);
  const [status, setStatus] = useState("");
  async function upload() {
    if (!file) { setStatus("Escolha uma imagem ou PDF primeiro."); return; }
    setStatus("A interface está pronta. Configure autenticação e armazenamento para habilitar uploads.");
  }
  return <main className="shell">
    <header><div className="brand">Manga<span>Voice</span> ✦</div><span className="pill">BETA • 0.1</span></header>
    <section className="hero">
      <div><p className="eyebrow">SUA HISTÓRIA GANHA VOZ</p><h1>Leia com os olhos.<br/><em>Viva com os ouvidos.</em></h1>
      <p className="muted">Importe páginas que você tem autorização para processar, traduza e transforme os diálogos em narração.</p></div>
      <div className="art"><div className="orb">漫画</div><b>✦</b></div>
    </section>
    <section className="panel">
      <h2>Adicionar conteúdo</h2>
      <p className="muted">Envie páginas ou um documento permitido. A importação por link será habilitada apenas para fontes com integração autorizada.</p>
      <label className="drop">📚<strong> Escolher arquivo</strong><small>Imagem ou PDF • até {process.env.NEXT_PUBLIC_MAX_UPLOAD_MB ?? "20"} MB</small>
        <input type="file" accept="image/*,application/pdf" onChange={e=>setFile(e.target.files?.[0] ?? null)}/>
      </label>
      {file && <p className="muted">Selecionado: {file.name}</p>}
      <h3>Onde guardar?</h3>
      <div className="choices">
        <button className={mode==="temporary"?"choice selected":"choice"} onClick={()=>setMode("temporary")}>⏱ Temporário <small>Expira automaticamente</small></button>
        <button className={mode==="library"?"choice selected":"choice"} onClick={()=>setMode("library")}>📚 Minha biblioteca <small>Salvar na sua conta</small></button>
      </div>
      <button className="primary" onClick={upload}>Continuar</button>
      {status && <p className="status">{status}</p>}
    </section>
    <p className="foot">Protótipo inicial. Processamento, login, pagamentos e integrações de IA ainda precisam ser configurados.</p>
  </main>;
}
