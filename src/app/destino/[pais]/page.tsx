import {notFound} from 'next/navigation';
import {destinosPais} from '@/lib/destinos';
export function generateStaticParams(){return destinosPais.map(d=>({pais:d.slug}))}
export default function Destino({params}:{params:{pais:string}}){
 const d=destinosPais.find(x=>x.slug===params.pais); if(!d)notFound();
 return <main className="bg-[#eef3fc] text-[#14213d]"><section className="px-5 pb-2 pt-10"><div className="mx-auto max-w-[980px]"><p className="mb-3 font-extrabold tracking-wide text-[#1747a6]">QUEM JÁ FOI</p><a href="/" className="font-bold text-[#1747a6] underline">← Todos os destinos</a><h1 className="mt-6 text-[clamp(2rem,8vw,3rem)] font-extrabold leading-tight">{d.nome}, contada por quem já foi.</h1><p className="mt-4 text-lg">Quem mora lá, ou já fez essa viagem, orienta quem ainda vai.</p></div></section>
 <section className="px-5 py-8"><div className="mx-auto grid max-w-[980px] gap-4 md:grid-cols-2"><a href="#interesse" className="rounded-2xl bg-[#ffc933] px-6 py-6 text-center text-xl font-extrabold">Quero morar lá</a><a href="#interesse" className="rounded-2xl border-2 border-[#1747a6] px-6 py-6 text-center text-xl font-extrabold text-[#1747a6]">Quero viajar para lá</a></div></section>
 <section id="interesse" className="px-5 pb-6"><div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8"><h2 className="text-2xl font-extrabold">Fale com quem já foi para {d.nome}.</h2><p className="mt-3">Deixa teu pedido aqui. Quando houver um orientador real conferido para este destino, a conversa acontece aqui dentro, sem perfil inventado.</p><a href="/#pedido" className="mt-5 block rounded-full bg-[#1747a6] px-5 py-4 text-center font-extrabold text-white">Quero orientação</a><a href="/seja-mentor" className="mt-3 block rounded-full border-2 border-[#1747a6] px-5 py-4 text-center font-extrabold text-[#1747a6]">Já fui e quero orientar</a></div></section>
 </main>
}
