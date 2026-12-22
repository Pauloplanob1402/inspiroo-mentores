"use client";
import { useState } from "react";
import { callFunction } from "@/lib/api";
const exemplos = [["Eletricista em Braga","Como foi achar trabalho e alugar casa."],["Enfermeira no Porto","Quanto tempo levou para exercer a profissão."],["Mãe de dois em Lisboa","Escola, saúde e custo do mês."]];
export default function Home(){
 const [nome,setNome]=useState(""); const [email,setEmail]=useState(""); const [profissao,setProfissao]=useState(""); const [cidade,setCidade]=useState(""); const [duvida,setDuvida]=useState(""); const [consentimento,setConsentimento]=useState(false); const [loading,setLoading]=useState(false); const [done,setDone]=useState(false); const [error,setError]=useState<string|null>(null);
 async function enviar(){ if(!nome.trim()||!email.trim()||!profissao.trim()||!consentimento||loading)return; setLoading(true); setError(null); try{ await callFunction("apply-mentor",{name:nome.trim(),bio:`[QUERO IR] Profissão: ${profissao.trim()}. Cidade desejada: ${cidade.trim()||"não informada"}. Maior dúvida: ${duvida.trim()||"não informada"}.`,category:"exterior",contact:email.trim()}); setDone(true);}catch(err){setError(err instanceof Error?err.message:"algo deu errado");}finally{setLoading(false);} }
 const input="w-full rounded-xl border border-[#9aa8c4] bg-white px-4 py-3.5 text-[#14213d] outline-none focus:border-[#1747a6]";
 return <main className="bg-[#fffaf0] text-[#14213d]">
  <section className="bg-[radial-gradient(circle_at_top_right,#f4c95d_0,transparent_32%),linear-gradient(135deg,#0b2a5b,#1747a6_58%,#0f766e)] px-5 py-16 text-white sm:py-20"><div className="mx-auto max-w-2xl">
   <p className="mb-5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold tracking-[0.18em]">QUEM JÁ FOI</p>
   <h1 className="text-[clamp(2.5rem,9vw,4.4rem)] font-bold leading-[1.08]">Portugal não é difícil. Difícil é chegar sem saber o que ninguém conta.</h1>
   <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-50 sm:text-xl">Você pode pesquisar por meses. Ou falar 30 minutos com um brasileiro da sua profissão que já mora lá. Ele já errou, já pagou caro, já descobriu o atalho. E pode te contar antes de você embarcar.</p>
   <a href="#pedido" className="mt-8 block rounded-2xl bg-[#ffc933] px-6 py-5 text-center text-lg font-extrabold text-[#14213d] shadow-[0_18px_40px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5">Quero falar com quem já foi</a>
   <p className="mt-3 text-sm">Sem pagar nada agora. Sem promessa de visto, emprego ou moradia.</p>
   <p className="mt-5 text-sm">Já mora em Portugal? <a className="font-bold underline" href="/seja-mentor">Conta o que você aprendeu</a></p>
  </div></section>
  <section className="px-5 py-10"><div className="mx-auto max-w-2xl rounded-3xl border border-[#eadfc8] bg-white p-6 shadow-sm"><p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#0f766e]">Pergunta de hoje · 1 minuto</p><h2 className="mt-3 text-3xl font-extrabold leading-tight">Quanto custa viver em Braga sem passar aperto?</h2><p className="mt-3 leading-relaxed">Todo dia, uma pergunta só. Você lê rápido, salva tua cidade e profissão, e amanhã a pergunta vem mais certa para você.</p><a href="#pedido" className="mt-5 block rounded-2xl bg-[#14213d] px-5 py-4 text-center font-extrabold text-white">Ver o que quem já foi conta</a><p className="mt-3 text-center text-sm">Volte amanhã cedo. Sem spam, sem gritaria.</p></div></section><section className="px-5 py-12"><div className="mx-auto max-w-2xl"><h2 className="mb-4 text-2xl font-bold">Com quem você poderia falar</h2>
   {exemplos.map(([t,x])=><div key={t} className="my-3 rounded-2xl border border-[#eadfc8] bg-white p-5 shadow-sm"><b>{t}</b> <small className="rounded bg-[#eef3fc] px-2 py-0.5">exemplo</small><br/>{x}</div>)}
   <p className="mt-4 text-sm">É a experiência de quem vive lá. Não é assessoria de imigração nem promessa de visto, emprego ou moradia.</p></div></section>
  <section className="px-5 py-12"><div className="mx-auto max-w-2xl"><h2 className="mb-4 text-2xl font-bold">Como saber que a pessoa mora lá</h2>
   <p>Antes de publicar um perfil, vamos conferir:</p><ul className="mt-3 list-disc space-y-2 pl-6"><li>Videochamada ao vivo, com a pessoa em Portugal.</li><li>Telefone português, confirmado por código.</li><li>Comprovante recente de endereço, visto na chamada. Não guardamos cópia.</li><li>Profissão, por LinkedIn ou registro profissional, quando houver.</li></ul>
   <p className="mt-4">Cada perfil mostrará a cidade e o mês da conferência. Endereço, documento e telefone não aparecem.</p>
   <h2 className="mb-3 mt-10 text-2xl font-bold">Se algo der errado</h2><p>Se a pessoa faltar ou não for quem disse ser, a conversa não acontece e você não perde nada.</p></div></section>
  <section id="pedido" className="bg-[#eef6f3] px-5 py-14"><div className="mx-auto max-w-2xl"><h2 className="mb-5 text-2xl font-bold">Deixe seu contato</h2>
   {done?<p className="rounded-xl bg-white p-5 font-semibold">Pedido recebido. A gente entra em contato pelo e-mail informado. Você não pagou nada agora.</p>:<div className="space-y-4">
    <label className="block font-semibold">Nome<input className={input} value={nome} onChange={e=>setNome(e.target.value)} autoComplete="name"/></label>
    <label className="block font-semibold">E-mail<input className={input} type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
    <label className="block font-semibold">Profissão<input className={input} value={profissao} onChange={e=>setProfissao(e.target.value)}/></label>
    <label className="block font-semibold">Para qual cidade quer ir?<input className={input} value={cidade} onChange={e=>setCidade(e.target.value)}/></label>
    <label className="block font-semibold">Qual é a sua maior dúvida?<textarea className={input} rows={3} value={duvida} onChange={e=>setDuvida(e.target.value)}/></label>
    <label className="flex gap-3 text-sm"><input className="mt-1 h-5 w-5 shrink-0" type="checkbox" checked={consentimento} onChange={e=>setConsentimento(e.target.checked)}/>Aceito receber contato sobre este pedido. Posso pedir para apagar meus dados.</label>
    {error&&<p className="text-sm text-red-700">{error}</p>}
    <button onClick={enviar} disabled={!nome.trim()||!email.trim()||!profissao.trim()||!consentimento||loading} className="w-full rounded-xl bg-[#ffc933] px-6 py-5 text-lg font-extrabold shadow-lg disabled:opacity-50">{loading?"enviando...":"Quero conversar"}</button>
   </div>}</div></section></main>;
}
