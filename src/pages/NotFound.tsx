import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
    <p className="text-7xl font-black text-brand-gradient">404</p>
    <h1 className="text-2xl font-black">Página no encontrada</h1>
    <Link to="/" className="btn-login">
      <span className="relative z-10">Volver al inicio</span>
    </Link>
  </div>
);

export default NotFound;
