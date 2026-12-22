"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function CartaContent() {
  const params = useSearchParams();
  const texto = params.get("texto") ?? "";
  const mentor = params.get("mentor") ?? "alguém da tribo";

  async function handleShare() {
    const shareText = `"${texto}"\n\n— ${mentor}, no Quem já foi.\n\n${window.location.origin}`;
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
    <main className="min-h-screen flex items-center justify-center px-6 py-14">
      <div className="w-full max-w-md rise-once">
        <div className="rounded-3xl p-8 bg-[#eef3fc] border border-[#d5ddec] text-center">
          <p
            className="text-2xl leading-snug mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            &ldquo;{texto}&rdquo;
          </p>
          <p className="text-sm font-semibold text-[#1747a6] mb-1">{mentor}</p>
          <p className="text-xs text-[#43506b]">via Quem já foi.</p>
        </div>

        <button
          onClick={handleShare}
          className="w-full mt-6 bg-[#ffc933] text-ink font-semibold rounded-2xl py-3.5 text-sm hover:opacity-90 transition-opacity"
        >
          compartilhar esse conselho
        </button>

        <a
          href="/"
          className="block mt-4 text-center text-xs text-[#43506b] hover:text-[#14213d] transition-colors"
        >
          voltar para o Quem já foi.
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
