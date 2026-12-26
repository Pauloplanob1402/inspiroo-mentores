"use client";

import { useState } from "react";
import { callFunction } from "@/lib/api";
import { destinosPais } from "@/lib/destinos";

const perguntas = [
  ["Portugal", "Quanto custa viver em Lisboa sem passar aperto?"],
  ["Portugal", "Como é alugar casa chegando do Brasil?"],
  ["Estados Unidos", "O que você queria ter ouvido antes de ir?"],
  ["Portugal", "Qual foi o maior susto de quem chegou?"],
  ["Estados Unidos", "Quanto tempo levou para se sentir em casa?"],
];

const origens=[{cidade:"São Paulo",lat:-23.5505,lon:-46.6333,aeroporto:"Guarulhos (GRU)"},{cidade:"Porto Alegre",lat:-29.0346,lon:-51.2177,aeroporto:"Salgado Filho (POA)"},{cidade:"Rio de Janeiro",lat:-22.9068,lon:-43.1729,aeroporto:"Galeão (GIG)"},{cidade:"Belo Horizonte",lat:-19.9167,lon:-43.9345,aeroporto:"Confins (CNF)"},{cidade:"Brasília",lat:-15.7939,lon:-47.8828,aeroporto:"Brasília (BSB)"}];
const cidadesSonho=[{cidade:"Londres",pais:"Inglaterra",lat:51.5074,lon:-0.1278,aeroporto:"Heathrow (LHR)",lingua:"inglês"},{cidade:"Nova York",pais:"Estados Unidos",lat:40.7128,lon:-74.006,aeroporto:"JFK (JFK)",lingua:"inglês"},{cidade:"Paris",pais:"França",lat:48.8566,lon:2.3522,aeroporto:"Charles de Gaulle (CDG)",lingua:"francês"},{cidade:"Tóquio",pais:"Japão",lat:35.6762,lon:139.6503,aeroporto:"Haneda (HND)",lingua:"japonês"},{cidade:"Madri",pais:"Espanha",lat:40.4168,lon:-3.7038,aeroporto:"Barajas (MAD)",lingua:"espanhol"},{cidade:"Singapura",pais:"Singapura",lat:1.3521,lon:103.8198,aeroporto:"Changi (SIN)",lingua:"inglês"},{cidade:"Roma",pais:"Itália",lat:41.9028,lon:12.4964,aeroporto:"Fiumicino (FCO)",lingua:"italiano"},{cidade:"Dubai",pais:"Emirados Árabes",lat:25.2048,lon:55.2708,aeroporto:"Dubai (DXB)",lingua:"árabe e inglês"},{cidade:"Berlim",pais:"Alemanha",lat:52.52,lon:13.405,aeroporto:"Berlim (BER)",lingua:"alemão"},{cidade:"Barcelona",pais:"Espanha",lat:41.3874,lon:2.1686,aeroporto:"El Prat (BCN)",lingua:"espanhol e catalão"},{cidade:"Lisboa",pais:"Portugal",lat:38.7223,lon:-9.1393,aeroporto:"Lisboa (LIS)",lingua:"português"},{cidade:"Miami",pais:"Estados Unidos",lat:25.7617,lon:-80.1918,aeroporto:"Miami (MIA)",lingua:"inglês e espanhol"}];
function distanciaKm(a:{lat:number,lon:number},b:{lat:number,lon:number}){const r=(g:number)=>g*Math.PI/180;const x=Math.sin(r(b.lat-a.lat)/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(r(b.lon-a.lon)/2)**2;return Math.round(2*6371*Math.asin(Math.sqrt(x))/10)*10;}
const perguntasDoDia=["Quanto custa viver em {cidade} sem passar aperto?","Como é alugar casa em {cidade} chegando do Brasil?","O que muda no trabalho de quem chega em {cidade}?","Como funciona a saúde para quem mora em {cidade}?","Qual foi o maior susto de quem chegou em {cidade}?","O que quem mora em {cidade} queria ter ouvido antes de vir?","Como é a rotina de um brasileiro em {cidade}?"];

const exemplos = [
  ["Eletricista em Braga", "Como foi achar trabalho e alugar casa."],
  ["Enfermeira no Porto", "Quanto tempo levou para exercer a profissão."],
  ["Mãe de dois em Lisboa", "Escola, saúde e custo do mês."],
];

export default function Home() {
  const [nome, setNome] = useState("");
  const [contato, setContato] = useState("");
  const [destino, setDestino] = useState("Portugal");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [perguntaEscolhida, setPerguntaEscolhida] = useState("");
  const [cidadeSonho, setCidadeSonho] = useState("Lisboa");
  const [origem, setOrigem] = useState(origens[0]);
  const sonho = cidadesSonho.find((d) => d.cidade === cidadeSonho) || cidadesSonho[10];
  const diaDoAno = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0).getTime())/86400000);
  const perguntaHoje = perguntasDoDia[diaDoAno % perguntasDoDia.length].replace("{cidade}", sonho.cidade);
  const pergunta = perguntas[new Date().getDate() % perguntas.length];
  const portugal = destinosPais.find((d) => d.slug === "portugal");
  const eua = destinosPais.find((d) => d.slug === "estados-unidos");

  async function enviar() {
    if (!nome.trim() || !contato.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      await callFunction("apply-mentor", {
        name: nome.trim(),
        bio: `[QUERO IR] Destino: ${destino}.${perguntaEscolhida ? ` Pergunta: ${perguntaEscolhida}` : ""}`,
        category: "exterior",
        contact: contato.trim(),
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "algo deu errado");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-xl border border-[#9aa8c4] bg-white px-4 py-3.5 text-[#14213d] outline-none focus:border-[#1747a6]";

  return (
    <main className="bg-[#eef3fc] text-[#14213d]">
      <section className="px-5 pb-12 pt-6 md:pt-10">
        <div className="mx-auto max-w-[980px]">
          <p className="text-2xl font-extrabold tracking-tight">
            travecia <span className="font-bold text-[#52627f]">· atravessar em companhia</span>
          </p>
          <img
            src="/capa-mundo.svg"
            alt="Asa do avião no pôr do sol, a caminho do mundo"
            className="mb-6 mt-5 h-[180px] w-full rounded-[28px] object-cover shadow md:h-[340px]"
          />
          <h1 className="max-w-[860px] text-[clamp(2.2rem,8vw,4.2rem)] font-extrabold leading-[1.02]">
            Fale com quem já mora <span className="text-[#e94f1d]">em Portugal</span>.
          </h1>
          <p className="mt-4 max-w-[740px] text-lg leading-relaxed md:text-xl">
            Antes de decidir, converse com um brasileiro que já vive lá. Custo, casa,
            trabalho e o que ninguém conta, em uma conversa só.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#pedido"
              className="rounded-full bg-[#ffc933] px-8 py-4 text-lg font-extrabold shadow"
            >
              Perguntar agora
            </a>
            <span className="font-bold">Sem cadastro para olhar. Sem pagar nada agora.</span>
          </div>
          <p className="mt-4 text-base">
            Já mora fora?{" "}
            <a className="font-bold text-[#1747a6] underline" href="/seja-mentor">
              Ajude quem vem. Pergunte quando for a sua vez
            </a>
            .
          </p>
          <p className="mt-3 max-w-[740px] font-bold leading-relaxed">
            Mora em Portugal? Você será remunerado pelas conversas quando a
            cobrança abrir, e quem orienta fica com a maior parte. Entrar agora
            não custa nada.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <a href="/destino/portugal" className="overflow-hidden rounded-3xl bg-white shadow-sm">
              {portugal && (
                <img src={portugal.foto} alt="Portugal" className="h-52 w-full object-cover" />
              )}
              <div className="p-6">
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#e94f1d]">
                  Aberto primeiro
                </p>
                <h2 className="mt-2 text-3xl font-extrabold">Portugal</h2>
                <p className="mt-2 leading-relaxed">
                  Brasileiros que já vivem lá, conferidos um a um. Veja e pergunte.
                </p>
                <p className="mt-4 font-extrabold text-[#1747a6]">Ver Portugal →</p>
              </div>
            </a>
            <a
              href="/destino/estados-unidos"
              className="overflow-hidden rounded-3xl bg-white shadow-sm"
            >
              {eua && (
                <img
                  src={eua.foto}
                  alt="Estados Unidos"
                  className="h-52 w-full object-cover"
                />
              )}
              <div className="p-6">
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1747a6]">
                  Lista de espera
                </p>
                <h2 className="mt-2 text-3xl font-extrabold">Estados Unidos</h2>
                <p className="mt-2 leading-relaxed">
                  Deixe seu nome e avisamos quando abrir. Quem ajuda em Portugal também pode perguntar aqui.
                </p>
                <p className="mt-4 font-extrabold text-[#1747a6]">Ver Estados Unidos →</p>
              </div>
            </a>
          </div>

          <div className="mt-6 rounded-3xl bg-[#14213d] p-6 text-white md:p-8">
            <h2 className="text-2xl font-extrabold">Hoje você ajuda. Amanhã você pergunta.</h2>
            <p className="mt-3 max-w-[760px] leading-relaxed text-[#dbe6f7]">
              Já mora fora? Conte o que aprendeu. Quer ir para outro país depois?
              Pergunte a quem já está lá.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <p>
                <b>1) Toque numa pergunta</b>
                <br />
                Veja o que as pessoas querem saber, sem deixar dado nenhum.
              </p>
              <p>
                <b>2) Deixe nome e contato</b>
                <br />
                Só isso. A gente avisa quando houver alguém conferido para você.
              </p>
              <p>
                <b>3) Converse e decida</b>
                <br />
                Sem promessa de visto, emprego ou moradia.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="px-5 py-6">
        <div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-extrabold">Onde você se imagina acordando?</h2>
          <p className="mt-2">Toque numa cidade. Sonhe um pouco. Depois fale com quem já mora lá.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {cidadesSonho.map((d) => (
              <button key={d.cidade} onClick={() => setCidadeSonho(d.cidade)} className={`min-h-[44px] rounded-full border border-[#1747a6] px-4 py-2 font-bold ${sonho.cidade===d.cidade ? "bg-[#1747a6] text-white" : "text-[#1747a6]"}`}>{d.cidade}</button>
            ))}
          </div>
          <p className="mt-6 font-bold">E você sairia de onde?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {origens.map((o) => (
              <button key={o.cidade} onClick={() => setOrigem(o)} className={`min-h-[44px] rounded-full border border-[#1747a6] px-4 py-2 font-bold ${origem.cidade===o.cidade ? "bg-[#1747a6] text-white" : "text-[#1747a6]"}`}>{o.cidade}</button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-[#eef3fc] p-5">
            <p className="font-extrabold">{origem.cidade} → {sonho.cidade}, {sonho.pais}</p>
            <p className="mt-2">Distância em linha reta: cerca de {distanciaKm(origem, sonho).toLocaleString("pt-BR")} km. Embarque: {origem.aeroporto}. Desembarque: {sonho.aeroporto}. Língua: {sonho.lingua}.</p>
            <p className="mt-2 text-sm">A conexão muda conforme a data e a companhia, por isso não prometemos uma aqui. Distância calculada aqui, sem chute.</p>
            <p className="mt-4 font-semibold">{sonho.pais === "Portugal" ? "Portugal é a porta aberta primeiro. Fale com quem já mora lá." : sonho.pais === "Estados Unidos" ? "Estados Unidos está na lista de espera. Deixe seu nome e avisamos quando abrir." : `Sonhe com ${sonho.cidade}. Para conversar agora, comece por Portugal, aberto primeiro, ou entre na lista dos Estados Unidos.`}</p>
            <button onClick={() => { setDestino(sonho.pais === "Estados Unidos" ? "Estados Unidos" : "Portugal"); setPerguntaEscolhida(perguntaHoje); document.getElementById("pedido")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-4 min-h-[44px] rounded-full bg-[#ffc933] px-6 py-3 font-extrabold shadow">Perguntar agora</button>
          </div>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.16em] text-[#1747a6]">Pergunta de hoje · 1 minuto</p>
          <h3 className="mt-2 text-xl font-extrabold">{perguntaHoje}</h3>
          <p className="mt-2">Uma pergunta por dia. Um minuto. Amanhã tem outra.</p>
        </div>
      </section>

      <section className="px-5 py-6">
        <div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1747a6]">
            Pergunta de hoje · {pergunta[0]}
          </p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight">{pergunta[1]}</h2>
          <p className="mt-3 leading-relaxed">Toque numa pergunta. A gente leva ela para o seu pedido.</p>
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {perguntas.map(([dest, texto]) => (
              <button
                key={texto}
                onClick={() => {
                  setDestino(dest);
                  setPerguntaEscolhida(texto);
                  document.getElementById("pedido")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="min-w-[240px] rounded-2xl bg-[#eef3fc] p-4 text-left font-semibold"
              >
                <small className="font-extrabold uppercase text-[#1747a6]">{dest}</small>
                <br />
                {texto}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-6">
        <div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-extrabold">
            Os primeiros orientadores estão sendo conferidos. Nenhum perfil inventado
            aparece como real.
          </h2>
          <p className="mt-3">
            Os três abaixo são <b>exemplos ilustrativos</b>, não são perfis reais nem
            pessoas cadastradas.
          </p>
          {exemplos.map(([titulo, texto]) => (
            <div key={titulo} className="border-b border-[#d5ddec] py-4">
              <b>{titulo}</b>{" "}
              <small className="rounded bg-[#eef3fc] px-2 py-0.5">exemplo</small>
              <br />
              {texto}
            </div>
          ))}
          <h3 className="mt-8 text-xl font-extrabold">Como você sabe que a pessoa mora lá</h3>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Videochamada ao vivo, com a pessoa no país dela.</li>
            <li>Telefone do país, confirmado por código.</li>
            <li>Comprovante recente de endereço, visto na chamada. Não guardamos cópia.</li>
          </ul>
          <p className="mt-4 text-sm">
            Cada perfil mostrará cidade e mês da conferência. Endereço, documento e
            telefone não aparecem. Se a pessoa faltar ou não for quem disse ser, a
            conversa não acontece e você não perde nada.
          </p>
        </div>
      </section>

      <section id="pedido" className="scroll-mt-6 px-5 py-6 pb-12">
        <div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <div className="max-w-[640px]">
            <h2 className="text-2xl font-extrabold">Deixe seu nome e contato</h2>
            <p className="mb-5 mt-3 leading-relaxed">
              Sem pagar nada agora. Quando houver um orientador real conferido para o seu
              destino, avisamos você. Só isso, sem compromisso.
            </p>
            {done ? (
              <p className="rounded-xl bg-[#eef3fc] p-5 font-semibold">
                Pedido recebido. A gente entra em contato quando os primeiros
                orientadores reais estiverem conferidos. Você não pagou nada agora.
              </p>
            ) : (
              <div className="space-y-4">
                <label className="block font-semibold">
                  Seu nome
                  <input
                    className={input}
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    autoComplete="name"
                    placeholder="Seu nome"
                  />
                </label>
                <label className="block font-semibold">
                  E-mail ou WhatsApp
                  <input
                    className={input}
                    value={contato}
                    onChange={(e) => setContato(e.target.value)}
                    autoComplete="email"
                    placeholder="seu@email.com ou (51) 99999-9999"
                  />
                </label>
                <label className="block font-semibold">
                  Para onde você quer ir?
                  <select
                    className={input}
                    value={destino}
                    onChange={(e) => setDestino(e.target.value)}
                  >
                    <option>Portugal</option>
                    <option>Estados Unidos</option>
                  </select>
                </label>
                <p className="text-sm">Só para avisar quando abrir. Sem spam, sem expor seu número.</p>
                {error && <p className="text-sm text-red-700">{error}</p>}
                <button
                  onClick={enviar}
                  disabled={!nome.trim() || !contato.trim() || loading}
                  className="w-full rounded-xl bg-[#ffc933] px-6 py-5 text-lg font-extrabold shadow-lg disabled:opacity-50"
                >
                  {loading ? "enviando..." : "Perguntar agora"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="px-5 pb-10 text-center text-sm text-[#52627f]">
        <b>travecia</b> · fale com quem já mora lá
      </footer>
    </main>
  );
}
