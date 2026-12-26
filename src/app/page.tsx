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
