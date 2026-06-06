import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
    ArrowRight,
    CheckCircle,
    Cpu,
    Monitor,
    QrCode,
    Shield,
    Star,
    Wrench,
} from "lucide-react";

export function Hero() {
    const navigate = useNavigate();

    return (
        <section
            id="inicio"
            className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-6">
                            <Star size={14} className="text-[#2563EB]" />
                            <span className="text-xs font-medium text-[#2563EB]">
                                Plataforma de Inventario TI
                            </span>
                        </div>

                        <h1
                            className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1E3A8A] leading-tight mb-6"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Control total de tu inventario y reparaciones{" "}
                            <span className="text-[#2563EB]">en una sola plataforma</span>
                        </h1>

                        <p className="text-lg text-[#64748B] mb-8 leading-relaxed">
                            Administra equipos, usuarios, mantenimientos y reparaciones desde cualquier
                            dispositivo. Diseñado para tener orden, control y seguimiento.
                        </p>

                        <button
                            onClick={() => navigate("/app")}
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-[#2563EB] text-white rounded-xl font-semibold hover:bg-[#1E3A8A] transition-all duration-200 hover:shadow-xl hover:shadow-blue-200 active:scale-95 group"
                        >
                            Ingresar al Sistema
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 overflow-hidden">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                                <div className="flex-1 mx-4 h-5 bg-[#F8FAFC] rounded-md flex items-center px-3">
                                    <span className="text-xs text-[#94A3B8]">app.techinventory.com</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-4">
                                {[
                                    { label: "Total Equipos", value: "1,240", color: "bg-[#2563EB]", icon: Monitor },
                                    { label: "En Reparación", value: "6", color: "bg-[#EF4444]", icon: Wrench },
                                    { label: "Mantenimientos", value: "8", color: "bg-[#EAB308]", icon: Shield },
                                    { label: "Activos", value: "1,180", color: "bg-[#22C55E]", icon: CheckCircle },
                                ].map((card, i) => (
                                    <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                                        <div className={`w-8 h-8 rounded-lg ${card.color} flex items-center justify-center mb-2`}>
                                            <card.icon size={16} className="text-white" />
                                        </div>
                                        <div className="text-xl font-bold text-[#1E3A8A]">{card.value}</div>
                                        <div className="text-xs text-[#64748B]">{card.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#F8FAFC] rounded-xl p-4">
                                <div className="text-xs font-medium text-[#334155] mb-3">
                                    Inventario por Categoría
                                </div>

                                <div className="flex items-end gap-2 h-20">
                                    {[70, 45, 30, 20, 15, 10].map((h, i) => (
                                        <div
                                            key={i}
                                            className="flex-1 bg-[#2563EB] rounded-t-sm"
                                            style={{ height: `${h}%` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <motion.div
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-6 top-8 bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-center gap-2"
                        >
                            <CheckCircle size={16} className="text-green-600" />
                            <div>
                                <div className="text-xs font-semibold text-[#334155]">Reparación lista</div>
                                <div className="text-xs text-[#64748B]">Dell Latitude 5520</div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [5, -5, 5] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -left-6 bottom-12 bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-center gap-2"
                        >
                            <QrCode size={16} className="text-[#2563EB]" />
                            <div>
                                <div className="text-xs font-semibold text-[#334155]">QR Generado</div>
                                <div className="text-xs text-[#64748B]">EQ-001 escaneado</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}