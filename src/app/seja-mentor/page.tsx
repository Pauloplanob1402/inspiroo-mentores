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
      <main className="min-h-screen flex items-center justify-center px-6 text-center">
        <div className="rise-once max-w-sm">
          <p
            className="text-2xl mb-4"
            style={{ fontFamily: "var(--font-display)" }}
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
    <main className="min-h-screen bg-[#eef3fc] px-5 py-10 text-[#14213d]">
      <div className="mx-auto w-full max-w-md">
        <a href="/" className="mb-6 block"><img src="/logo-visto.svg" alt="visto.dev.br" className="w-[200px] max-w-[70vw]" /></a>
        <a href="/" className="mb-4 inline-block font-bold text-[#1747a6] underline">← Voltar para a página inicial</a>
        <p
          className="text-center text-3xl mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          conta como foi para você
        </p>
        <p className="text-center text-sm text-[#43506b] mb-8">
          cidade, há quanto tempo está lá, o que faz hoje e o que queria que tivessem te contado antes de ir. Cadastro leve agora, conferência séria antes de publicar, sem guardar documento.
        </p>

        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-4 cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-white border border-[#9aa8c4] flex items-center justify-center overflow-hidden shrink-0">
              {photoPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoPreview}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-[#43506b] text-center px-1">
                  sua foto
                </span>
              )}
            </div>
            <span className="text-xs text-[#1747a6] font-bold underline underline-offset-2">
              escolher foto (opcional por enquanto)
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handlePhoto(e.target.files?.[0] ?? null)}
            />
          </label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="seu nome"
            className="bg-white border border-[#9aa8c4] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1747a6] transition-colors"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white border border-[#9aa8c4] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1747a6] transition-colors text-[#14213d]"
          >
            <option value="">área principal</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="ex.: Braga, há 3 anos, trabalho com Uber. Posso falar de aluguel, trabalho e custo do mês. Queria que tivessem me contado..."
            maxLength={600}
            rows={4}
            className="bg-white border border-[#9aa8c4] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1747a6] transition-colors resize-none"
          />

          <input
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="seu e-mail ou whatsapp, pra gente te avisar"
            className="bg-white border border-[#9aa8c4] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1747a6] transition-colors"
          />

          {error && <p className="text-sm text-[#b42318]">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={
              !name.trim() || !bio.trim() || !category || !contact.trim() || loading
            }
            className="bg-[#ffc933] text-[#14213d] font-semibold rounded-xl py-3.5 text-sm disabled:opacity-50 hover:opacity-90 transition-opacity"
          >
            {loading ? "enviando..." : "enviar candidatura"}
          </button>
        </div>
      </div>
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
