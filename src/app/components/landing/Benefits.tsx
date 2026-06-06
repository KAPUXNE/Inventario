import { motion } from "motion/react";
import { benefits } from "../../../data/landingData";

export function Benefits() {
    return (
        <section id="características" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-3xl lg:text-4xl font-bold text-[#1E3A8A] mb-4"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Todo lo que necesitas en una plataforma
                    </h2>

                    <p className="text-[#64748B] max-w-2xl mx-auto">
                        Herramientas profesionales para gestionar inventarios, reparaciones y
                        mantenimientos de equipos de cómputo.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(37,99,235,0.12)" }}
                            className="bg-white border border-gray-100 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:border-[#2563EB]/20"
                        >
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                                <benefit.icon size={22} className="text-[#2563EB]" />
                            </div>

                            <h3
                                className="font-semibold text-[#1E3A8A] mb-2"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                {benefit.title}
                            </h3>

                            <p className="text-sm text-[#64748B] leading-relaxed">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}