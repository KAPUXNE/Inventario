import {
    Database,
    Wrench,
    History,
    QrCode,
    BarChart3,
    Users,
    Shield,
    Radio,
} from "lucide-react";

export const benefits = [
    {
        icon: Database,
        title: "Inventario centralizado",
        desc: "Gestiona todos tus equipos desde un solo lugar con información completa y actualizada.",
    },
    {
        icon: Wrench,
        title: "Control de reparaciones",
        desc: "Registra y da seguimiento a cada reparación con estados, técnicos y costos.",
    },
    {
        icon: History,
        title: "Historial completo",
        desc: "Consulta el historial de movimientos, reparaciones y mantenimientos de cada equipo.",
    },
    {
        icon: QrCode,
        title: "Escaneo QR",
        desc: "Genera códigos QR únicos para cada equipo y accede a su ficha al instante.",
    },
    {
        icon: BarChart3,
        title: "Reportes automáticos",
        desc: "Genera reportes en Excel y PDF con filtros dinámicos para toma de decisiones.",
    },
    {
        icon: Users,
        title: "Gestión multiusuario",
        desc: "Roles diferenciados: Administrador, Técnico y Consulta para control de acceso.",
    },
    {
        icon: Shield,
        title: "Control de mantenimientos",
        desc: "Programa y gestiona mantenimientos preventivos y correctivos con recordatorios.",
    },
    {
        icon: Radio,
        title: "Seguimiento en tiempo real",
        desc: "Monitorea el estado de tus equipos y reparaciones en tiempo real desde cualquier dispositivo.",
    },
];

export const stats = [
    { label: "Equipos registrados", value: 1240, suffix: "+" },
    { label: "Reparaciones realizadas", value: 845, suffix: "" },
    { label: "Usuarios activos", value: 320, suffix: "+" },
    { label: "Equipos en mantenimiento", value: 48, suffix: "" },
];

export const previewTabs = ["Dashboard", "Inventario", "Reparaciones", "Reportes"];