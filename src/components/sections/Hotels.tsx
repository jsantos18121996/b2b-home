import { useState } from "react";
import { BadgeCheck, Heart, MapPin, Star } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { hotels, type Hotel } from "@/data/home";
import { formatUSD } from "@/lib/format";
import { cn } from "@/lib/utils";

const ratingLabel = (rating: number) => (rating >= 9 ? "Excelente" : rating >= 8.5 ? "Fabuloso" : "Muy bueno");

const HotelCard = ({ hotel }: { hotel: Hotel }) => {
  const [fav, setFav] = useState(false);

  return (
    <article className="group cursor-pointer flex flex-col overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {hotel.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-white shadow-lg">
            {hotel.tag}
          </span>
        )}
        <button
          type="button"
          onClick={() => setFav((v) => !v)}
          aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={fav}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-md transition-transform hover:scale-110"
        >
          <Heart className={cn("h-5 w-5 transition-colors", fav ? "fill-primary text-primary" : "text-navy")} />
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="rounded-xl bg-white px-2.5 py-1 text-sm font-black text-secondary">{hotel.rating.toFixed(1)}</span>
          <span className="text-sm font-bold text-white drop-shadow">
            {ratingLabel(hotel.rating)} · {hotel.reviews.toLocaleString("es-PE")} opiniones
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex gap-0.5" aria-label={`${hotel.stars} estrellas`}>
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-sun text-sun" />
          ))}
        </div>
        <h3 className="mt-2 line-clamp-2 text-lg font-extrabold leading-snug">{hotel.name}</h3>
        <p className="mt-1 flex items-start gap-1 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {hotel.location}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {hotel.amenities.map((a) => (
            <span key={a} className="rounded-full bg-tertiary/10 px-2.5 py-1 text-xs font-bold text-secondary">
              {a}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t pt-4">
          <div>
            <p className="flex items-center gap-1 text-xs font-bold text-success">
              <BadgeCheck className="h-3.5 w-3.5" /> Confirmación inmediata
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{hotel.regime} · desde</p>
            <p className="text-2xl font-black text-navy">
              {formatUSD(hotel.priceFrom)}
              <span className="text-sm font-semibold text-muted-foreground"> /noche</span>
            </p>
          </div>
          <a
            href="#"
            className="rounded-full bg-primary px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-primary/30 transition-colors hover:bg-secondary"
          >
            Ver detalle
          </a>
        </div>
      </div>
    </article>
  );
};

const Hotels = () => (
  <section id="hoteles" className="scroll-mt-28 bg-white py-16 md:py-20">
    <div className="container">
      <SectionHeader
        eyebrow="Hoteles destacados"
        title="Hoteles con confirmación inmediata"
        subtitle="Resorts y hoteles seleccionados con tarifas netas para agencias."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  </section>
);

export default Hotels;
