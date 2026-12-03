import { LOGIN_URL } from "@/constants/urls";
import { ArrowRight, BadgeCheck, Building2, Headphones, Plane } from "lucide-react";

const stats = [
  { value: "+12M", label: "clientes atendidos" },
  { value: "+15K", label: "circuitos disponibles" },
  { value: "24/7", label: "soporte para agencias" },
];

const Hero = () => (
  <section className="relative isolate overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=70"
      alt=""
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-secondary/80 to-primary/60" />

    <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
      <div className="animate-fade-in text-white">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold ring-1 ring-white/30 backdrop-blur">
          <Building2 className="h-4 w-4" /> Plataforma exclusiva para agencias de viaje
        </span>
        <h1 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
          Vende más viajes con{" "}
          <span className="bg-gradient-to-r from-tertiary to-white bg-clip-text text-transparent">ClickAndBook Plus</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">
          Vuelos, hoteles, actividades, circuitos y cruceros con confirmación inmediata y las mejores comisiones del
          mercado. Todo en un solo lugar.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={LOGIN_URL} className="btn-login px-7 py-3 text-base">
            <span className="relative z-10">Iniciar sesión</span>
            <ArrowRight className="relative z-10 h-5 w-5" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 font-bold text-white transition-colors hover:bg-white hover:text-secondary"
          >
            Regístrate como agencia
          </a>
        </div>
        <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-3xl font-black text-white">{s.value}</dt>
              <dd className="text-sm text-white/75">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hidden lg:block">
        <div className="relative mx-auto max-w-sm animate-float rounded-3xl bg-white/95 p-6 shadow-elevated backdrop-blur">
          <p className="text-sm font-bold uppercase tracking-wider text-primary">Por qué elegirnos</p>
          <ul className="mt-4 space-y-4">
            {[
              { icon: BadgeCheck, title: "Agencia registrada en Mincetur", text: "Respaldo de Costamar Travel" },
              { icon: Plane, title: "World Travel Awards", text: "Líder en Sudamérica y Perú" },
              { icon: Headphones, title: "Ejecutivos dedicados", text: "Te acompañamos en cada venta" },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-gradient-diagonal text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-navy">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
