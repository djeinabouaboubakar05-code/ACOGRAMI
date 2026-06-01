import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-acogrami-green text-zinc-200 mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Colonne 1: Newsletter */}
          <div>
            <NewsletterForm />
          </div>

          {/* Colonne 2: Info ACOGRAMI */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">ACOGRAMI</h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Association de la Communauté du Grand Mifi.<br/>
              16 Villages, 1 seule famille. Chez nous c'est la<br/>
              solidarité, le vivre ensemble et le rayonnement.
            </p>
          </div>

          {/* Colonne 3: Liens rapides */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li><Link href="/" className="hover:text-[#D97736] transition-colors">Accueil</Link></li>
              <li><Link href="/apropos" className="hover:text-[#D97736] transition-colors">À propos</Link></li>
              <li><Link href="/actualites" className="hover:text-[#D97736] transition-colors">Actualités</Link></li>
              <li><Link href="/actualites" className="hover:text-[#D97736] transition-colors">Projets</Link></li>
              <li><Link href="/soutenir" className="hover:text-[#D97736] transition-colors">Soutenir</Link></li>
              <li><Link href="/membre" className="hover:text-[#D97736] transition-colors">Espace Membre</Link></li>
            </ul>
          </div>

          {/* Colonne 4: Contact & Réseaux */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-zinc-300 mb-6">
              <li className="flex items-start gap-3">
                <div className="mt-0.5"><MapPinIcon className="h-4 w-4" /></div>
                <span>Ngaoundéré, Région de l'Adamaoua,<br/>Cameroun</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>+237 654 96 60 95</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>fobiezogang@yahoo.fr</span>
              </li>
            </ul>
            
            <h4 className="font-bold text-white text-sm mb-3">Suivez-nous</h4>
            <div className="flex gap-3">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-90 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Section Partenaires / Logos */}
        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col items-center gap-6">
          <p className="text-sm font-medium text-zinc-400">Avec le soutien de :</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
            {/* Placeholders pour logos */}
            <div className="flex items-center gap-2 font-bold text-xl"><div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">M</div> MINJEC</div>
            <div className="flex items-center gap-2 font-bold text-xl"><div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">A</div> ADAMAOUA</div>
            <div className="flex items-center gap-2 font-bold text-xl"><div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">F</div> FEICOM</div>
          </div>
        </div>

        {/* Bouton Adhérer + Copyright */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col items-center gap-6">
          <Link
            href="/soutenir"
            className="rounded bg-[#D97736] px-10 py-3.5 font-bold text-white transition hover:bg-[#b86129] text-base"
          >
            Adhérer à l&apos;association
          </Link>
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} ACOGRAMI — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}

function MapPinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
