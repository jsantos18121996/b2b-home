import { Anchor, CalendarDays, Ship } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cruises, type Cruise } from "@/data/home";
import { formatUSD } from "@/lib/format";

const CruiseCard = ({ cruise }: { cruise: Cruise }) => (
  <article className="group cursor-pointer grid overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border/60 transition-all duration-500 hover:shadow-card-hover sm:grid-cols-[42%_1fr]">
    <div className="relative min-h-[220px] overflow-hidden">
      <img
        src={cruise.image}
        alt={`${cruise.title} - ${cruise.ship}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent sm:bg-gradient-to-r" />
      {cruise.tag && (
        <span className="absolute left-3 top-3 rounded-full bg-lime px-3 py-1 text-xs font-extrabold text-navy shadow">
          {cruise.tag}
        </span>
      )}
      <span className="absolute bottom-3 left-3 rounded-2xl bg-white/95 px-3 py-2 text-center leading-none shadow">
        <span className="block text-2xl font-black text-secondary">{cruise.nights}</span>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">noches</span>
      </span>
    </div>

    <div className="flex flex-col p-5">
      <p className="text-xs font-extrabold uppercase tracking-widest text-tertiary">{cruise.region}</p>
      <h3 className="mt-1 text-xl font-extrabold leading-snug">{cruise.title}</h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-secondary">
        <Ship className="h-4 w-4" /> {cruise.ship} · Cabina {cruise.category}
      </p>

      {/* Itinerario */}
      <ol className="mt-4 flex flex-wrap items-center gap-y-2 text-xs font-bold text-navy">
        {cruise.ports.map((port, i) => (
          <li key={`${port}-${i}`} className="flex items-center">
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1">
              {i === 0 && <Anchor className="h-3 w-3 text-primary" />}
              {port}
            </span>
            {i < cruise.ports.length - 1 && <span className="mx-1 h-px w-3 bg-border" />}
          </li>
        ))}
      </ol>

      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
        <CalendarDays className="h-4 w-4 text-primary" /> {cruise.days} días / {cruise.nights} noches · {cruise.dates}
      </p>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
        <div>
          <p className="text-xs text-muted-foreground">Desde, por persona</p>
          <p className="text-2xl font-black text-navy">{formatUSD(cruise.priceFrom)}</p>
        </div>
        <div className="flex gap-2">
          <a href="#" className="rounded-full border-2 border-secondary px-4 py-2 text-sm font-extrabold text-secondary transition-colors hover:bg-secondary hover:text-white">
            Ver detalles
          </a>
          <a href="#" className="rounded-full bg-primary px-4 py-2 text-sm font-extrabold text-white shadow-md shadow-primary/30 transition-colors hover:bg-secondary">
            Cotizar
          </a>
        </div>
      </div>
    </div>
  </article>
);

const Cruises = () => (
  <section id="cruceros" className="scroll-mt-28 bg-white py-16 md:py-20">
    <div className="container">
      <SectionHeader
        eyebrow="Cruceros"
        title={
          <>
            Cruceros <span className="text-brand-gradient">fluviales y oceánicos</span>
          </>
        }
        subtitle="Desde los mercados navideños del Danubio hasta el Caribe. Salidas confirmadas para tus clientes."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {cruises.map((cruise) => (
          <CruiseCard key={cruise.id} cruise={cruise} />
        ))}
      </div>
    </div>
  </section>
);

export default Cruises;
