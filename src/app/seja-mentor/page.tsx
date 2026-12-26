"use client";

import { useState } from "react";
import { callFunction } from "@/lib/api";

const CATEGORIES = [
  { value: "carreira", label: "carreira" },
  { value: "mente", label: "mente" },
  { value: "exterior", label: "morar fora" },
  { value: "ia", label: "IA no trabalho" },
  { value: "familia", label: "família" },
  { value: "financas", label: "finanças" },
];

export default function SejaMentor() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [category, setCategory] = useState("");
  const [contact, setContact] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handlePhoto(file: File | null) {
    setPhotoFile(file);
    if (file) setPhotoPreview(URL.createObjectURL(file));
    else setPhotoPreview(null);
  }

  async function handleSubmit() {
    if (!name.trim() || !bio.trim() || !category || !contact.trim() || loading)
      return;
    setLoading(true);
    setError(null);
    try {
      let photo_base64: string | undefined;
      let photo_mime: string | undefined;
      if (photoFile) {
        photo_base64 = await fileToBase64(photoFile);
        photo_mime = photoFile.type;
      }

      await callFunction("apply-mentor", {
        name: name.trim(),
        bio: bio.trim(),
        category,
        contact: contact.trim(),
        photo_base64,
        photo_mime,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "algo deu errado");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#eef3fc] px-5 text-center text-[#14213d]">
        <div className="rise-once w-full max-w-[640px] rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <p
            className="mb-4 text-3xl font-extrabold"
          >
            cadastro recebido.
          </p>
          <p className="text-sm text-[#43506b] leading-relaxed">
            a gente dá uma olhada com carinho em cada candidatura antes de
            colocar no ar. se fizer sentido, entramos em contato por{" "}
            {contact}.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#eef3fc] text-[#14213d]">
      <section className="bg-[#14213d] px-5 pb-24 pt-6 text-white md:pt-10">
        <div className="mx-auto w-full max-w-[980px]">
          <div className="mb-8 flex items-center justify-between gap-4">
            <a href="/" aria-label="travecia, página inicial" className="text-2xl font-extrabold tracking-tight">travecia <span className="font-bold text-[#b9c6e2]">· atravessar em companhia</span></a>
            <a href="/" className="shrink-0 rounded-full border border-white/40 px-4 py-2 text-sm font-bold">← voltar</a>
          </div>
          <p className="mb-3 inline-block rounded-full bg-[#ffc933] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#14213d]">quem já foi orienta quem ainda vai</p>
          <h1 className="max-w-[860px] text-[clamp(2.2rem,8vw,4.2rem)] font-extrabold leading-[1.02]">
            Você já foi.<br />Agora guia quem ainda vai.
          </h1>
          <p className="mt-4 max-w-[740px] text-lg leading-relaxed text-white/85 md:text-xl">
            Conta em 1 minuto onde você está, o que faz hoje e o que queria que tivessem te contado antes de ir. Sua experiência pode encurtar o caminho de outro brasileiro.
          </p>
          <p className="mt-3 max-w-[740px] text-lg font-bold leading-relaxed text-white md:text-xl">
            Mora em Portugal? Você será remunerado pelas conversas quando a cobrança abrir, e quem orienta fica com a maior parte. Entrar agora não custa nada.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/10 px-3 py-2">✓ remunerado pelas conversas</span>
            <span className="rounded-full bg-white/10 px-3 py-2">✓ cadastro leve</span>
            <span className="rounded-full bg-white/10 px-3 py-2">✓ sem documento</span>
            <span className="rounded-full bg-white/10 px-3 py-2">✓ nada publica sem conferência</span>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12">
        <div className="-mt-16 mx-auto w-full max-w-[720px] rounded-3xl bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xl font-black">Conta como foi para você</p>
          <p className="mb-6 mt-1 text-sm leading-relaxed text-[#43506b]">Poucos campos, do seu jeito. A gente confere com carinho antes de publicar.</p>

          <div className="flex flex-col gap-5">
            <label className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-[#b9c6e2] bg-[#eef3fc] p-4 transition hover:border-[#1747a6]">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-center text-xs font-bold text-[#43506b] shadow-sm">
                {photoPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photoPreview} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="px-2">sua foto</span>
                )}
              </div>
              <span>
                <span className="block font-black text-[#1747a6]">Escolher uma foto</span>
                <span className="mt-1 block text-sm text-[#43506b]">Foto real ajuda quem ainda vai a confiar. Opcional por enquanto.</span>
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhoto(e.target.files?.[0] ?? null)} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-black">Seu nome</span>
              <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSubmit()} placeholder="Como você quer aparecer" autoComplete="name" className="w-full rounded-2xl border border-[#b9c6e2] bg-white px-4 py-4 text-base outline-none transition focus:border-[#1747a6] focus:ring-4 focus:ring-[#1747a6]/10" />
            </label>

            <div>
              <p className="mb-2 text-sm font-black">Sobre o que você pode orientar?</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c.value} type="button" onClick={() => setCategory(c.value)} aria-pressed={category === c.value} className={category === c.value ? "rounded-full bg-[#1747a6] px-4 py-3 text-sm font-black text-white shadow-md" : "rounded-full border border-[#b9c6e2] bg-white px-4 py-3 text-sm font-bold text-[#14213d] transition hover:border-[#1747a6]"}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-black">Sua história em poucas linhas</span>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Ex.: Braga, há 3 anos, trabalho com Uber. Posso falar de aluguel, trabalho e custo do mês. Queria que tivessem me contado..." maxLength={600} rows={5} className="w-full resize-none rounded-2xl border border-[#b9c6e2] bg-white px-4 py-4 text-base leading-relaxed outline-none transition focus:border-[#1747a6] focus:ring-4 focus:ring-[#1747a6]/10" />
              <span className="mt-1 block text-right text-xs text-[#43506b]">{bio.length}/600</span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-black">E-mail ou WhatsApp</span>
              <input value={contact} onChange={(e) => setContact(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSubmit()} placeholder="Só pra gente te avisar, nunca público" autoComplete="email" className="w-full rounded-2xl border border-[#b9c6e2] bg-white px-4 py-4 text-base outline-none transition focus:border-[#1747a6] focus:ring-4 focus:ring-[#1747a6]/10" />
            </label>

            {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-[#b42318]">{error}</p>}

            <button onClick={handleSubmit} disabled={!name.trim() || !bio.trim() || !category || !contact.trim() || loading} className="w-full rounded-2xl bg-[#e94f1d] px-5 py-4 text-base font-black text-white shadow-[0_12px_28px_rgba(233,79,29,0.32)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:bg-[#ffc933] disabled:text-[#14213d] disabled:shadow-none disabled:opacity-70">
              {loading ? "enviando..." : "Quero orientar quem ainda vai →"}
            </button>
            <p className="text-center text-xs leading-relaxed text-[#43506b]">Sem pagar nada agora. Seu contato não fica público e nada é publicado sem conferência.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
