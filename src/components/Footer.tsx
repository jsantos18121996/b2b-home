import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import logo from "@/assets/logo-clickandbook.svg";

const columns = [
  {
    title: "Nuestra empresa",
    links: [
      "Quiénes somos",
      "RUC: 20126339632",
      "Razón social: Costamar Travel Cruise & Tours S.A.C.",
      "Términos y condiciones",
    ],
  },
  {
    title: "¿Cómo podemos ayudarte?",
    links: ["Consultas", "Regístrate como agencia", "Políticas de privacidad", "Libro de reclamaciones"],
  },
  {
    title: "Productos",
    links: ["Vuelos", "Hoteles", "Actividades", "Circuitos", "Cruceros"],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
  { icon: Linkedin, label: "LinkedIn" },
];

const Footer = () => (
  <footer className="bg-navy text-white">
    <div className="h-1 bg-brand-gradient" />
    <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
      <div>
        <div className="inline-block rounded-2xl bg-white px-4 py-3">
          <img src={logo} alt="ClickAndBook Plus" className="h-9 w-auto" />
        </div>
        <p className="mt-4 max-w-xs text-sm text-white/60">
          La plataforma B2B de Costamar Travel para agencias de viaje: inventario global con confirmación inmediata.
        </p>
        <ul className="mt-5 space-y-2 text-sm text-white/70">
          <li className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" /> (01) 615 5050
          </li>
          <li className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" /> info@costamar.com.pe
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Lima, Perú
          </li>
        </ul>
      </div>

      {columns.map((col) => (
        <div key={col.title}>
          <h4 className="text-base font-extrabold text-white">{col.title}</h4>
          <ul className="mt-4 space-y-2.5">
            {col.links.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="relative block text-[15px] text-white/60 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:h-px before:w-2.5 before:bg-primary before:opacity-0 before:transition-opacity hover:pl-4 hover:text-white hover:before:opacity-100"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="container flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-sm text-white/60 md:flex-row">
      <p className="text-center md:text-left">
        Copyright © {new Date().getFullYear()} ClickAndBook Plus, una marca de Costamar Travel Cruise &amp; Tours SAC - RUC:
        20126339632. Todos los derechos reservados.
      </p>
      <div className="flex items-center gap-2">
        <span className="mr-1 hidden text-white/50 sm:inline">Síguenos</span>
        {socials.map(({ icon: Icon, label }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-primary hover:text-white"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
