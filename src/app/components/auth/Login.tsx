import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Eye,
  EyeOff,
  Cpu,
  Monitor,
  Wrench,
  Shield,
  AlertCircle,
} from "lucide-react";
import { supabase } from "../../../lib/supabase";

export function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError("Correo o contraseña incorrectos.");
        return;
      }

      navigate("/app");
    } catch {
      setError("Ocurrió un error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  const handleRecoverPassword = async () => {
    setError("");

    if (!email) {
      setError("Escribe tu correo electrónico para recuperar tu contraseña.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError("No se pudo enviar el correo de recuperación.");
      return;
    }

    setError("Te enviamos un correo para recuperar tu contraseña.");
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-white/30 rounded-full" />
          <div className="absolute top-40 left-40 w-48 h-48 border border-white/20 rounded-full" />
          <div className="absolute bottom-20 right-20 w-80 h-80 border border-white/20 rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Cpu size={28} className="text-white" />
            </div>

            <span
              className="text-3xl font-bold text-white"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              TechInventory
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-10 max-w-xs">
            {[
              {
                icon: Monitor,
                label: "Inventario",
                value: "1,240 equipos",
                color: "bg-blue-400/20",
              },
              {
                icon: Wrench,
                label: "Reparaciones",
                value: "6 activas",
                color: "bg-red-400/20",
              },
              {
                icon: Shield,
                label: "Mantenimiento",
                value: "8 programados",
                color: "bg-yellow-400/20",
              },
              {
                icon: Monitor,
                label: "Activos",
                value: "98% operativos",
                color: "bg-green-400/20",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`${card.color} backdrop-blur-sm border border-white/20 rounded-xl p-4 text-left`}
              >
                <card.icon size={18} className="text-white mb-2" />
                <div className="text-white/60 text-xs">{card.label}</div>
                <div className="text-white text-sm font-semibold">{card.value}</div>
              </motion.div>
            ))}
          </div>

          <h2
            className="text-2xl font-bold text-white mb-3"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Gestión inteligente de activos
          </h2>

          <p className="text-blue-200 text-sm leading-relaxed max-w-sm">
            Controla tu inventario, reparaciones y mantenimientos desde una sola plataforma profesional.
          </p>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-[#F8FAFC] p-6 sm:p-12">
        <div className="lg:hidden flex items-center justify-center gap-2 mb-10">
          <div className="w-10 h-10 bg-[#2563EB] rounded-xl flex items-center justify-center">
            <Cpu size={20} className="text-white" />
          </div>

          <span
            className="text-2xl font-bold text-[#1E3A8A]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            TechInventory
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <div className="mb-8">
              <h1
                className="text-2xl font-bold text-[#1E3A8A] mb-1"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Bienvenido
              </h1>

              <p className="text-[#64748B] text-sm">
                Ingresa tus credenciales para continuar
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3 mb-6"
              >
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-red-600 text-sm">{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-2">
                  Correo electrónico
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@empresa.com"
                  className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#334155] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#334155] mb-2">
                  Contraseña
                </label>

                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-11 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#334155] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#334155] transition-colors"
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleRecoverPassword}
                  className="text-sm text-[#2563EB] hover:text-[#1E3A8A] font-medium transition-colors"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#2563EB] text-white rounded-xl font-semibold hover:bg-[#1E3A8A] transition-all duration-200 hover:shadow-lg hover:shadow-blue-200 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Iniciando sesión...
                  </>
                ) : (
                  "Iniciar Sesión"
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-[#94A3B8] mt-6">
            © 2026 TechInventory ·{" "}
            <a href="#" className="hover:text-[#64748B]">
              Aviso de privacidad
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}