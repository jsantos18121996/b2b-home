import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: integrar con el servicio de autenticación de agencias.
    toast.info("Inicio de sesión pendiente de integración con el servicio de autenticación.");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-tertiary/25 blur-3xl" />

        <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-elevated ring-1 ring-border/60">
          <Link to="/" className="inline-flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
          <h1 className="mt-4 text-3xl font-black">Iniciar sesión</h1>
          <p className="mt-1 text-muted-foreground">Accede con las credenciales de tu agencia.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-bold text-navy">Correo electrónico</span>
              <span className="mt-1 flex items-center gap-2 rounded-xl border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <input type="email" required autoComplete="email" className="h-11 w-full bg-transparent outline-none" placeholder="agencia@correo.com" />
              </span>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-navy">Contraseña</span>
              <span className="mt-1 flex items-center gap-2 rounded-xl border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  className="h-11 w-full bg-transparent outline-none"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="text-muted-foreground hover:text-primary"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
            <div className="text-right">
              <a href="#" className="text-sm font-bold text-secondary hover:text-primary">
                Olvidé mi contraseña
              </a>
            </div>
            <button type="submit" className="btn-login w-full justify-center py-3 text-base">
              <LogIn className="relative z-10 h-5 w-5" />
              <span className="relative z-10">Iniciar sesión</span>
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            ¿No tienes acceso?{" "}
            <a href="#" className="font-extrabold text-primary hover:underline">
              Regístrate como agencia
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
