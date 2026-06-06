import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function CTA() {
    const navigate = useNavigate();

    return (
        <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2
                        className="text-3xl lg:text-4xl font-bold text-[#1E3A8A] mb-4"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Comienza a gestionar tu inventario hoy
                    </h2>

                    <p className="text-[#64748B] mb-8">
                        Plataforma lista para usar. Sin configuraciones complejas.
                    </p>

                    <button
                        onClick={() => navigate("/app")}
                        className="inline-flex items-center gap-2 px-10 py-4 bg-[#2563EB] text-white rounded-xl font-semibold hover:bg-[#1E3A8A] transition-all duration-200 hover:shadow-xl hover:shadow-blue-200 active:scale-95 group"
                    >
                        Ingresar al Sistema
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}