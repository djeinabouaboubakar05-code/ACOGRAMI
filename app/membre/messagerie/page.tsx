"use client";

import { useState } from "react";
import { Send, Trash2, Mail, MailOpen } from "lucide-react";

const MESSAGES_MOCK = [
  { id: "1", expediteur: "Responsable Bamougoum", objet: "Réunion mensuelle du 15 mars", date: "12/03/2026", lu: false, contenu: "Bonjour, nous vous invitons à la réunion mensuelle qui se tiendra le 15 mars à 15h au siège de l'ACOGRAMI." },
  { id: "2", expediteur: "Admin ACOGRAMI", objet: "Validation de votre adhésion", date: "10/01/2026", lu: true, contenu: "Votre demande d'adhésion a été validée. Bienvenue au sein de la communauté ACOGRAMI !" },
];

export default function MessageriePage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [showCompose, setShowCompose] = useState(false);

  const selectedMsg = MESSAGES_MOCK.find((m) => m.id === selected);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Messagerie</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">Vos messages internes ACOGRAMI.</p>
        </div>
        <button
          onClick={() => setShowCompose(true)}
          className="flex items-center gap-2 bg-acogrami-green text-white px-4 py-2 rounded-xl font-semibold hover:bg-[#13382c] transition-colors text-sm"
        >
          <Send className="h-4 w-4" />
          Nouveau message
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[400px]">
        {/* Liste des messages */}
        <div className="md:col-span-1 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800">
          {MESSAGES_MOCK.map((msg) => (
            <button
              key={msg.id}
              onClick={() => setSelected(msg.id)}
              className={`w-full text-left p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors ${selected === msg.id ? "bg-acogrami-green/5 border-l-2 border-acogrami-green" : ""}`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-semibold ${!msg.lu ? "text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-400"}`}>
                  {msg.expediteur}
                </p>
                {!msg.lu && <span className="h-2 w-2 rounded-full bg-acogrami-accent mt-1 shrink-0" />}
              </div>
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-1 truncate">{msg.objet}</p>
              <p className="text-xs text-zinc-400 mt-1">{msg.date}</p>
            </button>
          ))}
        </div>

        {/* Contenu du message */}
        <div className="md:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
          {selectedMsg ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{selectedMsg.objet}</h2>
                  <p className="text-sm text-zinc-500 mt-1">De : {selectedMsg.expediteur} — {selectedMsg.date}</p>
                </div>
                <button className="text-red-500 hover:text-red-700 transition-colors">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
              <hr className="border-zinc-100 dark:border-zinc-800" />
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{selectedMsg.contenu}</p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-400 gap-3">
              {selected === null ? <MailOpen className="h-12 w-12" /> : <Mail className="h-12 w-12" />}
              <p className="text-sm">Sélectionnez un message pour le lire</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Nouveau message */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 w-full max-w-lg shadow-2xl space-y-4">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Nouveau message</h2>
            <input type="text" placeholder="Destinataire" className="w-full border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-2.5 dark:bg-zinc-800 focus:outline-none focus:border-acogrami-green" />
            <input type="text" placeholder="Objet" className="w-full border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-2.5 dark:bg-zinc-800 focus:outline-none focus:border-acogrami-green" />
            <textarea rows={5} placeholder="Votre message..." className="w-full border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-2.5 dark:bg-zinc-800 focus:outline-none focus:border-acogrami-green resize-none" />
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowCompose(false)} className="px-5 py-2.5 border border-zinc-300 rounded-xl text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">Annuler</button>
              <button onClick={() => setShowCompose(false)} className="px-5 py-2.5 bg-acogrami-green text-white rounded-xl text-sm font-medium hover:bg-[#13382c] flex items-center gap-2">
                <Send className="h-4 w-4" />Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
