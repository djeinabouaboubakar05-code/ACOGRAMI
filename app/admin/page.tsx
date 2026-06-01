import type { Metadata } from "next";
import { Users, MapPin, TrendingUp, FolderOpen, Calendar, CheckCircle2, XCircle } from "lucide-react";

export const metadata: Metadata = { title: "Tableau de bord | Administration ACOGRAMI" };

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Tableau de bord Admin</h1>
        <p className="mt-2 text-zinc-400">Vue globale de l'association ACOGRAMI.</p>
      </div>

      {/* Statistiques globales */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Membres totaux", value: "152", icon: Users, color: "text-blue-400 bg-blue-900/30" },
          { label: "Villages actifs", value: "16", icon: MapPin, color: "text-green-400 bg-green-900/30" },
          { label: "Projets en cours", value: "5", icon: FolderOpen, color: "text-yellow-400 bg-yellow-900/30" },
          { label: "Événements à venir", value: "3", icon: Calendar, color: "text-purple-400 bg-purple-900/30" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-zinc-900 p-5 rounded-2xl border border-white/10 flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}><Icon className="h-5 w-5" /></div>
              <div>
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Graphique fictif d'évolution */}
      <div className="bg-zinc-900 rounded-2xl border border-white/10 p-6">
        <h2 className="font-bold text-white mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-acogrami-accent" />Évolution des membres (mock)</h2>
        <div className="flex items-end gap-2 h-32">
          {[40, 55, 70, 85, 100, 120, 152].map((v, i) => (
            <div key={i} className="flex-1 bg-acogrami-green/30 hover:bg-acogrami-green/60 transition-colors rounded-t-lg relative group" style={{ height: `${(v / 152) * 100}%` }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-zinc-400 opacity-0 group-hover:opacity-100">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-zinc-500">
          {["Nov", "Dec", "Jan", "Fév", "Mar", "Avr", "Mai"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Événements à valider */}
        <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-bold text-white">Événements à valider</h2>
            <a href="/admin/evenements" className="text-xs text-acogrami-accent hover:underline">Voir tout</a>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { titre: "Fête des cultures Mifi 2026", village: "Bafoussam" },
              { titre: "Forum jeunesse ACOGRAMI", village: "Bamougoum" },
            ].map((ev) => (
              <div key={ev.titre} className="flex items-center justify-between p-4 gap-3">
                <div>
                  <p className="font-medium text-white text-sm">{ev.titre}</p>
                  <p className="text-xs text-zinc-400">{ev.village}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-green-900/40 text-green-400 text-xs rounded-lg hover:bg-green-900/60"><CheckCircle2 className="h-3.5 w-3.5" />Valider</button>
                  <button className="flex items-center gap-1 px-3 py-1.5 bg-red-900/40 text-red-400 text-xs rounded-lg hover:bg-red-900/60"><XCircle className="h-3.5 w-3.5" />Rejeter</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Derniers utilisateurs inscrits */}
        <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-bold text-white">Derniers inscrits</h2>
            <a href="/admin/utilisateurs" className="text-xs text-acogrami-accent hover:underline">Voir tout</a>
          </div>
          <div className="divide-y divide-white/5">
            {[
              { nom: "Marie Tchouasso", role: "MEMBRE", village: "Bamougoum" },
              { nom: "Paul Nkongue", role: "MEMBRE", village: "Bafoussam" },
              { nom: "Claire Fotso", role: "VISITEUR", village: "Bandjoun" },
            ].map((u) => (
              <div key={u.nom} className="flex items-center justify-between p-4 gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-acogrami-green/20 flex items-center justify-center text-acogrami-green text-xs font-bold">
                    {u.nom[0]}
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{u.nom}</p>
                    <p className="text-xs text-zinc-400">{u.village}</p>
                  </div>
                </div>
                <span className="text-xs bg-acogrami-green/20 text-green-400 rounded-full px-2.5 py-1 font-medium">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
