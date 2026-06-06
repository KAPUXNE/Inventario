import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { previewTabs } from "../../../data/landingData";
import { DashboardPreview } from "./previews/DashboardPreview";
import { InventarioPreview } from "./previews/InventarioPreview";
import { ReparacionesPreview } from "./previews/ReparacionesPreview";
import { ReportesPreview } from "./previews/ReportesPreview";

const previewComponents = [
    DashboardPreview,
    InventarioPreview,
    ReparacionesPreview,
    ReportesPreview,
];

export function SystemPreview() {
    const [activeTab, setActiveTab] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % previewTabs.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const PreviewComponent = previewComponents[activeTab];

    return (
        <section className="py-24 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2
                        className="text-3xl lg:text-4xl font-bold text-[#1E3A8A] mb-4"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Vista previa del sistema
                    </h2>

                    <p className="text-[#64748B]">
                        Explora las principales secciones de la plataforma
                    </p>
                </motion.div>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="flex border-b border-gray-100">
                        {previewTabs.map((tab, i) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(i)}
                                className={`flex-1 py-4 text-sm font-medium transition-all duration-200 ${activeTab === i
                                    ? "text-[#2563EB] border-b-2 border-[#2563EB] bg-blue-50/50"
                                    : "text-[#64748B] hover:text-[#334155]"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="p-6 min-h-[320px]">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="h-full"
                        >
                            <PreviewComponent />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}