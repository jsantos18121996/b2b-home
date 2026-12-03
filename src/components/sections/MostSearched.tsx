import { CalendarDays, Clock, Plane, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { topRoutes, type TopRoute } from "@/data/home";
import { formatUSD } from "@/lib/format";

const RouteCard = ({ route }: { route: TopRoute }) => (
  <article className="group cursor-pointer relative h-[420px] overflow-hidden rounded-3xl shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover">
    <img
      src={route.image}
      alt={`${route.destinationCity}, ${route.country}`}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
      {route.tag && (
        <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-white shadow-lg">
          <TrendingUp className="h-3.5 w-3.5" /> {route.tag}
        </span>
      )}
      {/* Identificador de ruta nacional */}
      {route.scope === "nacional" && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-extrabold text-navy shadow">
          <span className="flex h-3 w-4 overflow-hidden rounded-[2px] ring-1 ring-black/10" aria-hidden="true">
            <span className="w-1/3 bg-[#d91023]" />
            <span className="w-1/3 bg-white" />
            <span className="w-1/3 bg-[#d91023]" />
          </span>
          Perú
        </span>
      )}
    </div>
    <span className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/40 backdrop-blur">
      {route.stops}
    </span>

    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
      {/* Códigos IATA */}
      <div className="flex items-center gap-3">
        <span className="text-3xl font-black tracking-tight">{route.origin}</span>
        <span className="relative h-px flex-1 bg-white/40">
          <Plane className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 text-tertiary transition-all duration-700 group-hover:left-[85%]" />
        </span>
        <span className="text-3xl font-black tracking-tight">{route.destination}</span>
      </div>
      <p className="mt-1 text-sm text-white/80">
        {route.originCity} → <strong className="text-white">{route.destinationCity}</strong>, {route.country}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <span className="flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2 backdrop-blur">
          <Clock className="h-3.5 w-3.5 text-tertiary" /> {route.flightTime}
        </span>
        <span className="flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2 backdrop-blur">
          <CalendarDays className="h-3.5 w-3.5 text-tertiary" /> {route.weeklyFlights} vuelos/sem
        </span>
      </div>
      <p className="mt-2 truncate text-xs text-white/70">{route.airlines.join(" · ")}</p>

      {/* Popularidad */}
      <div className="mt-3">
        <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-white/70">
          <span>Búsquedas</span>
          <span>{route.popularity}%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${route.popularity}%` }} />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-xs text-white/70">Desde</p>
          <p className="text-2xl font-black">{formatUSD(route.priceFrom)}</p>
        </div>
        <a
          href="#"
          className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-secondary transition-colors hover:bg-primary hover:text-white"
        >
          Ver vuelos
        </a>
      </div>
    </div>
  </article>
);

const MostSearched = () => (
  <section id="mas-buscados" className="scroll-mt-28 py-16 md:py-20">
    <div className="container">
      <SectionHeader
        eyebrow="Tendencias"
        title={
          <>
            ¡Los <span className="text-brand-gradient">más buscados</span>!
          </>
        }
        subtitle="Las rutas con más búsquedas de nuestras agencias a nivel global. Tarifas referenciales por persona, solo ida."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {topRoutes.map((route) => (
          <RouteCard key={`${route.origin}-${route.destination}`} route={route} />
        ))}
      </div>
    </div>
  </section>
);

export default MostSearched;
