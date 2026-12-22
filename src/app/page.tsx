"use client";
import { useState } from "react";
import { callFunction } from "@/lib/api";
const exemplos = [["Eletricista em Braga","Como foi achar trabalho e alugar casa."],["Enfermeira no Porto","Quanto tempo levou para exercer a profissão."],["Mãe de dois em Lisboa","Escola, saúde e custo do mês."]];
export default function Home(){
 const [nome,setNome]=useState(""); const [email,setEmail]=useState(""); const [profissao,setProfissao]=useState(""); const [cidade,setCidade]=useState(""); const [duvida,setDuvida]=useState(""); const [consentimento,setConsentimento]=useState(false); const [loading,setLoading]=useState(false); const [done,setDone]=useState(false); const [error,setError]=useState<string|null>(null);
 async function enviar(){ if(!nome.trim()||!email.trim()||!profissao.trim()||!consentimento||loading)return; setLoading(true); setError(null); try{ await callFunction("apply-mentor",{name:nome.trim(),bio:`[QUERO IR] Profissão: ${profissao.trim()}. Cidade desejada: ${cidade.trim()||"não informada"}. Maior dúvida: ${duvida.trim()||"não informada"}.`,category:"exterior",contact:email.trim()}); setDone(true);}catch(err){setError(err instanceof Error?err.message:"algo deu errado");}finally{setLoading(false);} }
 const input="w-full rounded-xl border border-[#9aa8c4] bg-white px-4 py-3.5 text-[#14213d] outline-none focus:border-[#1747a6]";
 return <main className="bg-white text-[#14213d]">
  <section className="bg-[#1747a6] px-5 py-12 text-white"><div className="mx-auto max-w-[560px]">
   <p className="mb-4 font-bold tracking-wide">QUEM JÁ FOI</p>
   <h1 className="text-[clamp(2.1rem,8vw,3.2rem)] font-bold leading-[1.08]">Sua vida em Portugal, contada por quem já vive lá.</h1>
   <p className="mt-4 text-lg leading-relaxed">Escolha a cidade. Imagine a rotina. Fale com um brasileiro real antes de embarcar.</p>
   <a href="#pedido" className="mt-6 block rounded-full bg-[#ffc933] px-6 py-4 text-center text-lg font-extrabold text-[#14213d] shadow-[0_10px_24px_rgba(0,0,0,0.22)]">Começar meu sonho</a>
   <p className="mt-3 text-sm">Sem pagar nada agora.</p>
   <p className="mt-5 text-sm">Já mora em Portugal? <a className="font-bold underline" href="/seja-mentor">Conta o que você aprendeu</a></p>
  </div></section>
  <section className="px-5 py-10"><div className="mx-auto max-w-[560px]"><h2 className="text-2xl font-extrabold">Onde você se imagina?</h2><div className="mt-4 flex flex-wrap gap-2">{["Braga","Porto","Lisboa","Coimbra","Faro"].map(c=><button key={c} onClick={()=>setCidade(c)} className="rounded-full border border-[#1747a6] px-4 py-2 font-bold text-[#1747a6]">{c}</button>)}</div><div className="mt-5 rounded-2xl bg-[#eef3fc] p-5"><p className="font-extrabold">{cidade||"Braga"}, Portugal</p><p className="mt-2">Distância de São Paulo: cerca de 7.900 km. Embarque provável: GRU. Desembarque: Porto (OPO) ou Lisboa (LIS). Conexão comum: Lisboa ou Madri. Língua: português.</p><p className="mt-2 text-sm">Dado fixo, sem IA inventando. Com cadastros reais, entram moradores, profissões, tempo lá e temas.</p></div></div></section><section className="px-5 py-6"><div className="mx-auto max-w-[560px] rounded-2xl bg-[#eef3fc] p-5"><p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1747a6]">Pergunta de hoje · 1 minuto</p><h2 className="mt-3 text-2xl font-extrabold leading-tight">Quanto custa viver em Braga sem passar aperto?</h2><p className="mt-3 leading-relaxed">Uma pergunta por dia. Um minuto. Amanhã tem outra.</p><a href="#pedido" className="mt-5 block rounded-full bg-[#1747a6] px-5 py-4 text-center font-extrabold text-white">Falar com um morador real</a><p className="mt-3 text-center text-sm">Volte amanhã cedo. Sem spam, sem gritaria.</p></div></section><section className="px-5 py-12"><div className="mx-auto max-w-[560px]"><h2 className="mb-4 text-2xl font-bold">Com quem você poderia falar</h2>
   {exemplos.map(([t,x])=><div key={t} className="border-b border-[#d5ddec] py-4"><b>{t}</b> <small className="rounded bg-[#eef3fc] px-2 py-0.5">exemplo</small><br/>{x}</div>)}
   <p className="mt-4 text-sm">É a experiência de quem vive lá. Não é assessoria de imigração nem promessa de visto, emprego ou moradia.</p></div></section>
  <section className="px-5 py-12"><div className="mx-auto max-w-[560px]"><h2 className="mb-4 text-2xl font-bold">Como saber que a pessoa mora lá</h2>
   <p>Antes de publicar um perfil, vamos conferir:</p><ul className="mt-3 list-disc space-y-2 pl-6"><li>Videochamada ao vivo, com a pessoa em Portugal.</li><li>Telefone português, confirmado por código.</li><li>Comprovante recente de endereço, visto na chamada. Não guardamos cópia.</li><li>Profissão, por LinkedIn ou registro profissional, quando houver.</li></ul>
   <p className="mt-4">Cada perfil mostrará a cidade e o mês da conferência. Endereço, documento e telefone não aparecem.</p>
   <h2 className="mb-3 mt-10 text-2xl font-bold">Se algo der errado</h2><p>Se a pessoa faltar ou não for quem disse ser, a conversa não acontece e você não perde nada.</p></div></section>
  <section id="pedido" className="bg-[#eef3fc] px-5 py-12"><div className="mx-auto max-w-[560px]"><h2 className="mb-5 text-2xl font-bold">Agora sim: falar com um morador real, aqui dentro</h2>
   {done?<p className="rounded-xl bg-white p-5 font-semibold">Pedido recebido. A gente entra em contato pelo e-mail informado. Você não pagou nada agora.</p>:<div className="space-y-4">
    <label className="block font-semibold">Nome<input className={input} value={nome} onChange={e=>setNome(e.target.value)} autoComplete="name"/></label>
    <label className="block font-semibold">E-mail<input className={input} type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>
    <label className="block font-semibold">Profissão<input className={input} value={profissao} onChange={e=>setProfissao(e.target.value)}/></label>
    <label className="block font-semibold">Para qual cidade quer ir?<input className={input} value={cidade} onChange={e=>setCidade(e.target.value)}/></label>
    <label className="block font-semibold">Qual é a sua maior dúvida?<textarea className={input} rows={3} value={duvida} onChange={e=>setDuvida(e.target.value)}/></label>
    <label className="flex gap-3 text-sm"><input className="mt-1 h-5 w-5 shrink-0" type="checkbox" checked={consentimento} onChange={e=>setConsentimento(e.target.checked)}/>A conversa fica aqui no site. E-mail é só campainha de mensagem nova, sem expor número de ninguém. Aceito receber esse aviso. Posso pedir para apagar meus dados.</label>
    {error&&<p className="text-sm text-red-700">{error}</p>}
    <button onClick={enviar} disabled={!nome.trim()||!email.trim()||!profissao.trim()||!consentimento||loading} className="w-full rounded-xl bg-[#ffc933] px-6 py-5 text-lg font-extrabold shadow-lg disabled:opacity-50">{loading?"enviando...":"Quero conversar"}</button>
   </div>}</div></section></main>;
}
