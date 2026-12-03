import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Globe, LogIn, Mail, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo-clickandbook.svg";
import { LOGIN_URL } from "@/constants/urls";

const navItems = [
  { label: "Los más buscados", href: "#mas-buscados" },
  { label: "Hoteles", href: "#hoteles" },
  { label: "Actividades", href: "#actividades" },
  { label: "Cruceros", href: "#cruceros" },
];

export const LoginButton = ({ className, onClick }: { className?: string; onClick?: () => void }) => (
  <a href={LOGIN_URL} onClick={onClick} className={cn("btn-login group", className)}>
    <span className="relative z-10 grid h-7 w-7 place-items-center rounded-full bg-white/20 ring-1 ring-white/40 transition-transform duration-300 group-hover:rotate-12">
      <LogIn className="h-4 w-4" />
    </span>
    <span className="relative z-10 tracking-wide">Iniciar sesión</span>
  </a>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Barra superior con el degradado de ClickAndBook */}
      <div className="bg-brand-gradient text-white">
        <div className="container flex h-9 items-center justify-between text-xs font-semibold sm:text-sm">
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 opacity-80" />
            <a href="#" className="hover:underline">Español</a>
            <span className="opacity-50">|</span>
            <a href="#" className="opacity-80 hover:underline hover:opacity-100">English</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:info@costamar.com.pe" className="hidden items-center gap-1.5 hover:underline md:flex">
              <Mail className="h-4 w-4" /> info@costamar.com.pe
            </a>
            <a href="tel:+5116155050" className="flex items-center gap-1.5 hover:underline">
              <Phone className="h-4 w-4" /> (01) 615 5050
            </a>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div
        className={cn(
          "border-b bg-white/90 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "shadow-elevated" : "shadow-sm",
        )}
      >
        <nav className="container flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label="ClickAndBook Plus - Inicio">
            <img src={logo} alt="ClickAndBook Plus" className="h-10 w-auto sm:h-11" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="relative rounded-full px-4 py-2 text-[15px] font-bold text-navy transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LoginButton className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border text-navy transition-colors hover:bg-muted lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Menú móvil */}
        <div
          className={cn(
            "overflow-hidden border-t bg-white transition-[max-height] duration-300 lg:hidden",
            open ? "max-h-[480px]" : "max-h-0 border-t-0",
          )}
        >
          <ul className="container flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 font-bold text-navy hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <LoginButton className="w-full justify-center" onClick={() => setOpen(false)} />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
