import { motion } from "motion/react";
import { stats } from "../../../data/landingData";
import { AnimatedCounter } from "./AnimatedCounter";

export function Stats() {
    return (
        <section className="py-20 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="text-center"
                        >
                            <div
                                className="text-4xl lg:text-5xl font-bold text-white mb-2"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>

                            <div className="text-blue-200 text-sm">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}