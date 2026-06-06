import { Cpu, Github, Linkedin, Mail, Phone, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer id="contacto" className="bg-[#1E3A8A] text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                                <Cpu size={16} className="text-white" />
                            </div>

                            <span
                                className="font-bold text-lg"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                TechInventory
                            </span>
                        </div>

                        <p className="text-blue-200 text-sm leading-relaxed">
                            Plataforma profesional para gestión de inventario y reparaciones de equipos
                            de cómputo.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Contacto</h4>

                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-blue-200 text-sm">
                                <Mail size={14} />
                                <span>soporte@techinventory.com</span>
                            </div>

                            <div className="flex items-center gap-2 text-blue-200 text-sm">
                                <Phone size={14} />
                                <span>+52 (55) 1234-5678</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Síguenos</h4>

                        <div className="flex gap-3">
                            {[Twitter, Linkedin, Github].map((Icon, i) => (
                                <div
                                    key={i}
                                    className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors"
                                >
                                    <Icon size={16} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-blue-200 text-sm">
                        © 2026 TechInventory. Todos los derechos reservados.
                    </p>

                    <div className="flex gap-6">
                        <a href="#" className="text-blue-200 hover:text-white text-sm transition-colors">
                            Aviso de Privacidad
                        </a>

                        <a href="#" className="text-blue-200 hover:text-white text-sm transition-colors">
                            Términos de Uso
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}