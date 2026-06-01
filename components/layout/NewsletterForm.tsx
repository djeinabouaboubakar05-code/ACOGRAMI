"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  }

  return (
    <div className="w-full">
      <h3 className="font-bold text-white text-lg mb-2">Restez informé</h3>
      <p className="text-sm text-zinc-300 mb-4 max-w-sm">
        Abonnez-vous à notre newsletter pour ne rien manquer.
      </p>
      {sent ? (
        <p className="text-sm font-semibold text-green-400">
          Merci pour votre inscription !
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre e-mail"
            className="w-full rounded bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#D97736]"
          />
          <button
            type="submit"
            className="rounded bg-[#D97736] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#b86129] transition-colors whitespace-nowrap"
          >
            S'abonner
          </button>
        </form>
      )}
    </div>
  );
}
