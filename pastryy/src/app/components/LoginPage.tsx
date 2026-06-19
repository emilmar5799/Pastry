import { useState } from "react";
import { Eye, EyeOff, Cake, Lock, User, Shield } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [user, setUser] = useState("admin@pastryflora.com");
  const [pass, setPass] = useState("••••••••");

  return (
    <div style={{ background: "linear-gradient(135deg, #FFF0E8 0%, #FFF8F2 50%, #F0EBF7 100%)", fontFamily: "Inter, sans-serif" }}
      className="min-h-screen flex">
      {/* Left panel */}
      <div style={{ background: "linear-gradient(160deg, #B85C7A 0%, #8B3A58 60%, #86A788 100%)" }}
        className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div style={{ background: "rgba(255,255,255,0.08)", width: 400, height: 400, borderRadius: "50%" }}
          className="absolute -top-20 -left-20" />
        <div style={{ background: "rgba(255,255,255,0.05)", width: 300, height: 300, borderRadius: "50%" }}
          className="absolute -bottom-20 -right-10" />
        <div style={{ background: "rgba(134,167,136,0.3)", width: 200, height: 200, borderRadius: "50%" }}
          className="absolute top-1/2 right-10" />

        <div className="relative z-10 text-center">
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}
            className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Cake className="w-12 h-12 text-white" />
          </div>
          <h1 style={{ color: "#ffffff", fontSize: "32px", fontWeight: 700, lineHeight: 1.2 }} className="mb-2">
            SCM PastryFlora
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px" }} className="mb-10">
            Sistema de Gestión de Cadena de Suministro
          </p>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            {[
              { label: "Proveedores activos", value: "12" },
              { label: "Órdenes este mes", value: "48" },
              { label: "Sucursales", value: "4" },
              { label: "Eventos próximos", value: "6" },
            ].map((stat) => (
              <div key={stat.label}
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}
                className="rounded-xl p-4 text-center">
                <div style={{ color: "#ffffff", fontSize: "24px", fontWeight: 700 }}>{stat.value}</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "11px" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div style={{ background: "#ffffff", maxWidth: 420, width: "100%" }}
          className="rounded-2xl shadow-xl p-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div style={{ background: "linear-gradient(135deg, #B85C7A, #86A788)" }}
              className="w-10 h-10 rounded-xl flex items-center justify-center">
              <Cake className="w-5 h-5 text-white" />
            </div>
            <span style={{ color: "#B85C7A", fontSize: "18px", fontWeight: 700 }}>SCM PastryFlora</span>
          </div>

          <div className="mb-6">
            <h2 style={{ color: "#2F2F2F", fontSize: "22px", fontWeight: 700 }} className="mb-1">
              Bienvenido de vuelta
            </h2>
            <p style={{ color: "#6B6B6B", fontSize: "14px" }}>
              Ingresa tus credenciales para acceder al sistema
            </p>
          </div>

          <div className="space-y-4">
            {/* Username */}
            <div>
              <label style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }} className="block mb-1.5">
                Usuario / Correo
              </label>
              <div style={{ border: "1.5px solid rgba(184,92,122,0.3)", background: "#FFF8F2" }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg focus-within:ring-2 focus-within:ring-pink-200">
                <User className="w-4 h-4 flex-shrink-0" style={{ color: "#B85C7A" }} />
                <input
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  style={{
                    background: "transparent", border: "none", outline: "none",
                    color: "#2F2F2F", fontSize: "14px", width: "100%", fontFamily: "Inter, sans-serif"
                  }}
                  placeholder="correo@pastryflora.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }} className="block mb-1.5">
                Contraseña
              </label>
              <div style={{ border: "1.5px solid rgba(184,92,122,0.3)", background: "#FFF8F2" }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg focus-within:ring-2 focus-within:ring-pink-200">
                <Lock className="w-4 h-4 flex-shrink-0" style={{ color: "#B85C7A" }} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  style={{
                    background: "transparent", border: "none", outline: "none",
                    color: "#2F2F2F", fontSize: "14px", flex: 1, fontFamily: "Inter, sans-serif"
                  }}
                  placeholder="••••••••"
                />
                <button onClick={() => setShowPassword(!showPassword)}>
                  {showPassword
                    ? <EyeOff className="w-4 h-4" style={{ color: "#6B6B6B" }} />
                    : <Eye className="w-4 h-4" style={{ color: "#6B6B6B" }} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{ accentColor: "#B85C7A" }}
                  className="w-4 h-4"
                />
                <span style={{ color: "#6B6B6B", fontSize: "13px" }}>Recordarme</span>
              </label>
              <button style={{ color: "#B85C7A", fontSize: "13px" }}>¿Olvidaste tu contraseña?</button>
            </div>

            {/* Login button */}
            <button
              onClick={onLogin}
              style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "14px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
              className="w-full text-white py-3 rounded-xl shadow-lg hover:opacity-90 transition-opacity mt-2">
              Iniciar Sesión
            </button>
          </div>

          {/* Security notice */}
          <div style={{ background: "#F0F9F0", border: "1px solid #86A78830" }}
            className="flex items-start gap-2 mt-6 p-3 rounded-lg">
            <Shield className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#86A788" }} />
            <p style={{ color: "#4B7A4D", fontSize: "11px", lineHeight: 1.5 }}>
              Conexión segura SSL/TLS. El sistema registra todos los accesos.
              Después de 5 intentos fallidos, la cuenta será bloqueada automáticamente.
            </p>
          </div>

          <p style={{ color: "#6B6B6B", fontSize: "11px", textAlign: "center" }} className="mt-4">
            SCM PastryFlora v2.1 © 2025 — Proyecto Universitario
          </p>
        </div>
      </div>
    </div>
  );
}
