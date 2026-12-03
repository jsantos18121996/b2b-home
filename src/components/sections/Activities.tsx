import { ArrowUpRight, Clock, MapPin, Star } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { activities, type Activity } from "@/data/home";
import { formatUSD } from "@/lib/format";

const ActivityCard = ({ activity }: { activity: Activity }) => (
  <article className="group cursor-pointer relative overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-border/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover">
    <div className="relative aspect-[3/2] overflow-hidden">
      <img
        src={activity.image}
        alt={activity.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-secondary backdrop-blur">
        {activity.category}
      </span>
      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
        <Star className="h-3.5 w-3.5 fill-sun text-sun" /> {activity.rating.toFixed(1)}
      </span>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-primary" /> {activity.city}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5 text-tertiary" /> {activity.duration}
        </span>
      </div>
      <h3 className="mt-2 line-clamp-2 min-h-[3.25rem] text-lg font-extrabold leading-snug">{activity.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{activity.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Desde <span className="text-xl font-black text-navy">{formatUSD(activity.priceFrom)}</span>
        </p>
        <a
          href="#"
          aria-label={`Ver detalle de ${activity.title}`}
          className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient-diagonal text-white shadow-md transition-transform duration-300 group-hover:rotate-45"
        >
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  </article>
);

const Activities = () => (
  <section id="actividades" className="scroll-mt-28 py-16 md:py-20">
    <div className="container">
      <SectionHeader
        eyebrow="Actividades destacadas"
        title="Experiencias con confirmación inmediata"
        subtitle="Tours, excursiones y experiencias para complementar el viaje de tus pasajeros."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  </section>
);

export default Activities;
