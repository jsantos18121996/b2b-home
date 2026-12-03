/**
 * Datos estáticos del home B2B.
 * Contenido basado en https://www.costamar.com.pe/es (hoteles, actividades y cruceros destacados).
 * Precios, duraciones y frecuencias son referenciales: reemplazar por la API cuando esté disponible.
 */

const unsplash = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export type RouteScope = "internacional" | "nacional";

export interface TopRoute {
  scope: RouteScope;
  origin: string;
  originCity: string;
  destination: string;
  destinationCity: string;
  country: string;
  image: string;
  priceFrom: number;
  flightTime: string;
  stops: string;
  airlines: string[];
  weeklyFlights: number;
  popularity: number; // 0-100, porcentaje relativo de búsquedas
  tag?: string;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  image: string;
  stars: number;
  rating: number;
  reviews: number;
  priceFrom: number;
  regime: string;
  amenities: string[];
  tag?: string;
}

export interface Activity {
  id: number;
  title: string;
  city: string;
  image: string;
  category: string;
  duration: string;
  rating: number;
  priceFrom: number;
  description: string;
}

export interface Cruise {
  id: number;
  title: string;
  ship: string;
  category: string;
  region: string;
  image: string;
  days: number;
  nights: number;
  departurePort: string;
  ports: string[];
  dates: string;
  priceFrom: number;
  tag?: string;
}

export const topRoutes: TopRoute[] = [
  {
    scope: "internacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "MIA",
    destinationCity: "Miami",
    country: "Estados Unidos",
    image: unsplash("1535498730771-e735b998cd64"),
    priceFrom: 389,
    flightTime: "5h 50m",
    stops: "Directo",
    airlines: ["LATAM", "American Airlines"],
    weeklyFlights: 28,
    popularity: 96,
    tag: "#1 más buscado",
  },
  {
    scope: "internacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "BOG",
    destinationCity: "Bogotá",
    country: "Colombia",
    image: unsplash("1568632234157-ce7aecd03d0d"),
    priceFrom: 219,
    flightTime: "3h 20m",
    stops: "Directo",
    airlines: ["Avianca", "LATAM"],
    weeklyFlights: 42,
    popularity: 88,
  },
  {
    scope: "internacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "MAD",
    destinationCity: "Madrid",
    country: "España",
    image: unsplash("1539037116277-4db20889f2d4"),
    priceFrom: 849,
    flightTime: "12h 05m",
    stops: "Directo",
    airlines: ["Iberia", "LATAM", "Air Europa"],
    weeklyFlights: 21,
    popularity: 84,
  },
  {
    scope: "nacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "CUZ",
    destinationCity: "Cusco",
    country: "Perú",
    image: unsplash("1526392060635-9d6019884377"),
    priceFrom: 59,
    flightTime: "1h 20m",
    stops: "Directo",
    airlines: ["LATAM", "Sky", "JetSMART"],
    weeklyFlights: 140,
    popularity: 92,
  },
  {
    scope: "nacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "TPP",
    destinationCity: "Tarapoto",
    country: "Perú",
    image: unsplash("1432405972618-c60b0225b8f9"),
    priceFrom: 49,
    flightTime: "1h 15m",
    stops: "Directo",
    airlines: ["LATAM", "Sky", "JetSMART"],
    weeklyFlights: 70,
    popularity: 73,
  },
  {
    scope: "nacional",
    origin: "LIM",
    originCity: "Lima",
    destination: "AQP",
    destinationCity: "Arequipa",
    country: "Perú",
    // Wikimedia Commons: "Arequipa, Plaza de Armas and Volcan El Misti - panoramio.jpg"
    image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Arequipa%2C_Plaza_de_Armas_and_Volcan_El_Misti_-_panoramio.jpg",
    priceFrom: 45,
    flightTime: "1h 30m",
    stops: "Directo",
    airlines: ["LATAM", "Sky", "JetSMART"],
    weeklyFlights: 120,
    popularity: 81,
  },
];

export const hotels: Hotel[] = [
  {
    id: 11413,
    name: "ME Cabo",
    location: "Playa El Médano, Cabo San Lucas, México",
    image: unsplash("1551882547-ff40c63fe5fa"),
    stars: 4,
    rating: 8.9,
    reviews: 1240,
    priceFrom: 245,
    regime: "Solo alojamiento",
    amenities: ["Frente al mar", "Piscina", "Spa"],
    tag: "Más vendido",
  },
  {
    id: 70094,
    name: "The Reserve at Paradisus Palma Real",
    location: "Av. Barceló, Bávaro, Punta Cana",
    image: unsplash("1566073771259-6a8506099945"),
    stars: 5,
    rating: 9.3,
    reviews: 2185,
    priceFrom: 389,
    regime: "Todo incluido",
    amenities: ["Todo incluido", "Mayordomo", "Kids club"],
    tag: "Premium",
  },
  {
    id: 3292352,
    name: "TRS Coral Hotel - Adults Only",
    location: "Costa Mujeres, Cancún, México",
    image: unsplash("1520250497591-112f2f40a3f4"),
    stars: 5,
    rating: 9.1,
    reviews: 1760,
    priceFrom: 342,
    regime: "Todo incluido",
    amenities: ["Solo adultos", "Todo incluido", "Playa"],
  },
  {
    id: 582406,
    name: "TRS Turquesa Hotel - Adults Only",
    location: "Playa Bávaro, Punta Cana",
    image: unsplash("1571896349842-33c89424de2d"),
    stars: 5,
    rating: 9.0,
    reviews: 1432,
    priceFrom: 318,
    regime: "Todo incluido",
    amenities: ["Solo adultos", "Spa", "Golf"],
    tag: "Oferta",
  },
];

export const activities: Activity[] = [
  {
    id: 60971070,
    title: "De bares por el barrio de Getsemaní",
    city: "Cartagena",
    image: unsplash("1583531352515-8884af319dc1"),
    category: "Vida nocturna",
    duration: "3 h",
    rating: 4.8,
    priceFrom: 45,
    description: "Recorre los bares más auténticos del barrio más colorido de Cartagena con guía local.",
  },
  {
    id: 60831095,
    title: "Crucero por el Sena desde la Torre Eiffel con cena",
    city: "París",
    image: unsplash("1502602898657-3e91760cbb34"),
    category: "Gastronomía",
    duration: "2 h 30 min",
    rating: 4.7,
    priceFrom: 119,
    description: "Cena a bordo navegando frente a los monumentos iluminados de París.",
  },
  {
    id: 51492093,
    title: "Casa de Monet en Giverny + Outlet McArthurGlen",
    city: "París",
    image: unsplash("1499856871958-5b9627545d1a"),
    category: "Cultura",
    duration: "8 h",
    rating: 4.6,
    priceFrom: 98,
    description: "Visita los jardines que inspiraron a Monet y termina el día de compras.",
  },
  {
    id: 1004,
    title: "Buceo en el arrecife mesoamericano",
    city: "Cancún",
    image: unsplash("1544551763-46a013bb70d5"),
    category: "Aventura",
    duration: "4 h",
    rating: 4.9,
    priceFrom: 89,
    description: "Dos inmersiones guiadas en aguas turquesa con equipo incluido.",
  },
];

export const cruises: Cruise[] = [
  {
    id: 1,
    title: "Mercados Navideños del Danubio",
    ship: "MS Fidelio",
    category: "Superior",
    region: "Cruceros fluviales · Europa",
    image: unsplash("1516550893923-42d28e5677af"),
    days: 5,
    nights: 4,
    departurePort: "Viena",
    ports: ["Viena", "Bratislava", "Budapest", "Viena"],
    dates: "04 al 16 dic 2026",
    priceFrom: 1214,
    tag: "Nuevo",
  },
  {
    id: 2,
    title: "Mercados Navideños del Danubio",
    ship: "MS Arena",
    category: "Intermedia",
    region: "Cruceros fluviales · Europa",
    image: unsplash("1541343672885-9be56236302a"),
    days: 5,
    nights: 4,
    departurePort: "Viena",
    ports: ["Viena", "Budapest", "Bratislava", "Viena"],
    dates: "12 al 16 dic 2026",
    priceFrom: 1032,
    tag: "Nuevo",
  },
  {
    id: 3,
    title: "Caribe Oriental desde Miami",
    ship: "MSC Seascape",
    category: "Balcón",
    region: "Caribe",
    image: unsplash("1599640842225-85d111c60e6b"),
    days: 8,
    nights: 7,
    departurePort: "Miami",
    ports: ["Miami", "Puerto Plata", "San Juan", "Ocean Cay"],
    dates: "Salidas semanales 2027",
    priceFrom: 879,
  },
  {
    id: 4,
    title: "Bahamas y Cayo privado",
    ship: "Icon of the Seas",
    category: "Interior",
    region: "Caribe",
    image: unsplash("1548574505-5e239809ee19"),
    days: 5,
    nights: 4,
    departurePort: "Miami",
    ports: ["Miami", "Nassau", "Perfect Day CocoCay", "Miami"],
    dates: "Ene – Abr 2027",
    priceFrom: 649,
    tag: "Familias",
  },
];
