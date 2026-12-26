"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CartaContent() {
  const params = useSearchParams();
  const texto = params.get("texto") ?? "";
  const mentor = params.get("mentor") ?? "alguém da tribo";

  async function handleShare() {
    const shareText = `"${texto}"\n\n— ${mentor}, no travecia.\n\n${window.location.origin}`;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ text: shareText });
        return;
      } catch {
        // cancelado
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      alert("copiado — cola pra quem você quiser");
    } catch {
      // sem clipboard disponível também, sem mais fallback necessário
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef3fc] px-5 py-10 text-[#14213d]">
      <div className="rise-once w-full max-w-[640px]">
        <div className="rounded-3xl border border-[#d5ddec] bg-white p-6 text-center shadow-sm sm:p-8">
          <p
            className="text-2xl leading-snug mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            &ldquo;{texto}&rdquo;
          </p>
          <p className="text-sm font-semibold text-[#1747a6] mb-1">{mentor}</p>
          <p className="text-xs text-[#43506b]">via travecia, atravessar em companhia.</p>
        </div>

        <button
          onClick={handleShare}
          className="mt-6 w-full rounded-full bg-[#ffc933] px-6 py-4 text-base font-extrabold text-[#14213d] shadow hover:opacity-90"
        >
          compartilhar esse conselho
        </button>

        <a
          href="/"
          className="block mt-4 text-center text-xs text-[#43506b] hover:text-[#14213d] transition-colors"
        >
          voltar para o travecia.
        </a>
      </div>
    </main>
  );
}

export default function CartaPage() {
  return (
    <Suspense fallback={null}>
      <CartaContent />
    </Suspense>
  );
}
