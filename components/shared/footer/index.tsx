import { TbSchool } from "react-icons/tb";
import Link from "next/link";

// Stopka strony dla uzytkownikow niezalogowanych i zalogowanych
const Footer = () => {
  return (
    <footer className="bg-[#222B36] w-full py-16 px-8 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        <div className="flex flex-col gap-4">
          <Link
            className="text-white text-xl font-bold flex items-center gap-2"
            href="/"
          >
            <TbSchool className="text-3xl" />
            Evently
          </Link>
          <p className="text-[#a0aab8] text-base leading-relaxed max-w-xs">
            © {new Date().getFullYear()} Evently. Wszystkie wydarzenia w jednym miejscu.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          
          <Link className="text-white text-base font-semibold hover:opacity-80 transition-opacity" href="/about">
            O Evently
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/regulamin">
            Regulamin platformy
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/polityka-prywatnosci">
            Polityka prywatności
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/faq">
            Najczęstsze pytania (FAQ)
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          
          <Link className="text-white text-base font-semibold hover:opacity-80 transition-opacity" href="/events">
            Eksploruj wydarzenia
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/panel-ucznia">
            Strefa Ucznia
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/panel-nauczyciela">
            Strefa Nauczyciela
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/ranking-klas">
            Liga Klas
          </Link>
          <Link className="text-[#a0aab8] text-base hover:text-white transition-colors" href="/kontakt">
            Zgłoś problem / Pomoc
          </Link>
        </div>
      </div>
    </footer >
  );
};

export default Footer;
