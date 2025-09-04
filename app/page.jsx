"use client";
import React from "react";
import Image from "next/image";
import "@/app/globals.css";

function ChatBotWidget() {
  const [open, setOpen] = React.useState(false);
  const [hasWelcomed, setHasWelcomed] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => {
      setOpen(true);
      setHasWelcomed(true);
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  const telegramLink = "https://t.me/TuBotUsername"; // reemplazar
  const whatsappLink = "https://wa.me/526624532052?text=Hola%20Integradora%20HMO%2C%20necesito%20ayuda";

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        aria-label="Abrir asistente"
        onClick={() => setOpen((v) => !v)}
        className="group shadow-xl rounded-full p-3 bg-gradient-to-r from-orange-500 to-amber-400 text-slate-900 border border-white/10 hover:scale-105 transition"
      >
        <span className="text-2xl">🤖</span>
      </button>

      {open && (
        <div className="mt-3 w-80 max-w-[90vw] rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur p-4 shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full grid place-items-center bg-gradient-to-r from-orange-500 to-amber-400 text-slate-900 font-bold">IH</div>
            <div>
              <p className="text-sm font-semibold">Asistente Integradora HMO</p>
              <p className="text-xs text-white/60">En línea</p>
            </div>
          </div>
          <div className="mt-3 space-y-3">
            <div className="text-sm bg-white/5 border border-white/10 rounded-xl p-3">
              <p>¡Hola! ¿Te puedo ayudar en algo?</p>
              <p className="text-white/60 mt-1 text-xs">Elige una opción o escríbenos.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a href={telegramLink} className="text-center text-sm rounded-xl px-3 py-2 bg-white/10 hover:bg-white/15 border border-white/10">Telegram</a>
              <a href={whatsappLink} className="text-center text-sm rounded-xl px-3 py-2 bg-emerald-500/90 hover:bg-emerald-400 text-slate-950 font-semibold">WhatsApp</a>
              <a href="#contacto" className="col-span-2 text-center text-sm rounded-xl px-3 py-2 bg-white/10 hover:bg-white/15 border border-white/10">Cotización</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  const whatsappLink = "https://wa.me/526624532052?text=Hola%20Integradora%20HMO%2C%20quiero%20cotizar";

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <header className="sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3">
            <Image src="/logo-ih.png" alt="Logo Integradora HMO" width={220} height={50} />
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#categorias" className="hover:text-white">Catálogo</a>
            <a href="#marcas" className="hover:text-white">Marcas</a>
            <a href="#misionvision" className="hover:text-white">Misión & Visión</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
            <a href={whatsappLink} className="ml-2 rounded-xl px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-400 text-slate-950 font-semibold shadow-md">WhatsApp</a>
          </nav>
        </div>
      </header>

      <section id="inicio" className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">Integradora HMO</h1>
        <p className="mt-4 text-lg text-white/80">Todo para construcción, agro e industria en un solo lugar.</p>
      </section>

      {/* ... aquí puedes añadir categorías, marcas y misión/visión igual que en el triptico */}

      <section id="contacto" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold">Contacto</h2>
        <p className="mt-4">📞 <a href="tel:+526624532052">+52 662 453 2052</a></p>
        <p>✉️ mariana.villegas@integradorahmo.com.mx</p>
        <p>📍 Tabasco 488A, Col. Pimentel, Hermosillo, Sonora, México</p>
      </section>

      <ChatBotWidget />
    </main>
  );
}
