"use client";

import { useState } from "react";
import { callFunction } from "@/lib/api";
import { destinosPais } from "@/lib/destinos";

const perguntas = [
  "O que quem mora lá queria ter ouvido antes de ir?",
  "Quanto custa viver lá sem passar aperto?",
  "Como é alugar casa chegando do Brasil?",
  "Qual foi o maior susto de quem chegou?",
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
        bio: `[QUERO IR] Interesse registrado na página inicial do Travecia. Destino: ${destino}.`,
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
            Ninguém atravessa <span className="text-[#e94f1d]">sozinho</span>.
          </h1>
          <p className="mt-4 max-w-[740px] text-lg leading-relaxed md:text-xl">
            Como os hebreus no deserto, grande parte das pessoas está buscando sua Canaã
            terrena. Aqui, quem já foi orienta quem ainda vai, com nome, rosto e história
            verdadeira.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#pedido"
              className="rounded-full bg-[#ffc933] px-8 py-4 text-lg font-extrabold shadow"
            >
              Quero atravessar acompanhado
            </a>
            <span className="font-bold">Olhe sem cadastro. Sem pagar nada agora.</span>
          </div>
          <p className="mt-4 text-base">
            Já mora fora?{" "}
            <a className="font-bold text-[#1747a6] underline" href="/seja-mentor">
              Oriente hoje, atravesse de novo amanhã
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
                  A porta
                </p>
                <h2 className="mt-2 text-3xl font-extrabold">Portugal</h2>
                <p className="mt-2 leading-relaxed">
                  Começamos por aqui, formando os primeiros orientadores reais, conferidos
                  um a um.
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
                  O próximo desejo
                </p>
                <h2 className="mt-2 text-3xl font-extrabold">Estados Unidos</h2>
                <p className="mt-2 leading-relaxed">
                  Quem orienta em Portugal hoje pode querer atravessar para cá amanhã.
                  Entre na lista de espera.
                </p>
                <p className="mt-4 font-extrabold text-[#1747a6]">Ver Estados Unidos →</p>
              </div>
            </a>
          </div>

          <div className="mt-6 rounded-3xl bg-[#14213d] p-6 text-white md:p-8">
            <h2 className="text-2xl font-extrabold">Viajante dos dois lados</h2>
            <p className="mt-3 max-w-[760px] leading-relaxed text-[#dbe6f7]">
              Não é favor de um lado e pedido do outro. Quem já mora lá orienta hoje e
              pergunta amanhã, quando buscar a próxima terra. É assim que a sala se enche
              de gente de verdade, por curiosidade e por companhia.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <p>
                <b>1) Olhe sem cadastro</b>
                <br />
                Veja destinos, perguntas e histórias antes de deixar qualquer dado.
              </p>
              <p>
                <b>2) Fale com quem já foi</b>
                <br />
                Cadastro só na hora de conversar com uma pessoa real e conferida.
              </p>
              <p>
                <b>3) Decida acompanhado</b>
                <br />
                Sem promessa inventada de visto, emprego ou moradia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-6">
        <div className="mx-auto max-w-[980px] rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1747a6]">
            Pergunta de hoje · 1 minuto
          </p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight">{pergunta}</h2>
          <p className="mt-3 leading-relaxed">
            Uma pergunta por dia. Amanhã tem outra. Volte cedo, sem spam e sem gritaria.
          </p>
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
                  Para onde você quer atravessar?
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
                  {loading ? "enviando..." : "Quero atravessar acompanhado"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="px-5 pb-10 text-center text-sm text-[#52627f]">
        <b>travecia</b> · quem já foi orienta quem ainda vai
      </footer>
    </main>
  );
}
