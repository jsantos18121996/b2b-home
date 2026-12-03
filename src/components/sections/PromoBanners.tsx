import { ArrowRight } from "lucide-react";

const promos = [
  {
    eyebrow: "Viajes a medida",
    title: "Viajes a medida y personalizables",
    badge: "Hasta 30% de descuento",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=70",
    gradient: "from-secondary/90 via-secondary/60",
  },
  {
    eyebrow: "Ofertas top",
    title: "¡Europa más cerca que nunca! Conoce tu próximo destino",
    badge: "Salidas 2027",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=70",
    gradient: "from-primary/90 via-primary/60",
  },
];

const PromoBanners = () => (
  <section className="pb-4">
    <div className="container grid gap-6 md:grid-cols-2">
      {promos.map((p) => (
        <a
          key={p.title}
          href="#"
          className="group relative isolate flex min-h-[220px] overflow-hidden rounded-3xl p-7 text-white shadow-card transition-shadow hover:shadow-card-hover"
        >
          <img
            src={p.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className={`absolute inset-0 -z-10 bg-gradient-to-r ${p.gradient} to-transparent`} />
          <div className="flex max-w-xs flex-col">
            <span className="text-xs font-extrabold uppercase tracking-widest text-white/80">{p.eyebrow}</span>
            <h3 className="mt-2 text-2xl font-black leading-tight text-white">{p.title}</h3>
            <span className="mt-3 w-fit rounded-full bg-sun px-3 py-1 text-xs font-extrabold text-navy">{p.badge}</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 font-extrabold">
              Ver oferta <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default PromoBanners;
