import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Cpu, Menu, X } from "lucide-react";

export function Header() {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = ["Inicio", "Características", "Contacto"];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
                            <Cpu size={18} className="text-white" />
                        </div>

                        <span
                            className="font-bold text-[#1E3A8A]"
                            style={{ fontFamily: "'Poppins', sans-serif", fontSize: "1.1rem" }}
                        >
                            TechInventory
                        </span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        {links.map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-[#334155] hover:text-[#2563EB] transition-colors text-sm font-medium"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    <button
                        onClick={() => navigate("/login")}
                        className="hidden md:block px-5 py-2 bg-[#2563EB] text-white rounded-lg text-sm font-medium hover:bg-[#1E3A8A] transition-all duration-200 hover:shadow-lg hover:shadow-blue-200 active:scale-95"
                    >
                        Iniciar Sesión
                    </button>

                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X size={20} className="text-[#334155]" />
                        ) : (
                            <Menu size={20} className="text-[#334155]" />
                        )}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3"
                >
                    {links.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="block text-[#334155] py-2 text-sm font-medium"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}

                    <button
                        onClick={() => navigate("/login")}
                        className="w-full px-5 py-2 bg-[#2563EB] text-white rounded-lg text-sm font-medium"
                    >
                        Iniciar Sesión
                    </button>
                </motion.div>
            )}
        </header>
    );
}