export function DashboardPreview() {
    return (
        <div className="bg-[#F8FAFC] rounded-xl p-4 h-full">
            <div className="grid grid-cols-2 gap-3 mb-4">
                {["1,240 Equipos", "98 Activos", "6 Reparaciones", "$24,500 Costos"].map((item) => (
                    <div key={item} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                        <div className="w-8 h-2 bg-[#2563EB]/20 rounded mb-2" />
                        <div className="text-xs font-semibold text-[#334155]">{item}</div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 mb-3">
                <div className="text-xs text-[#334155] mb-2 font-medium">Reparaciones mensuales</div>

                <div className="flex items-end gap-1 h-16">
                    {[40, 65, 50, 80, 60, 30].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-[#2563EB] rounded-sm"
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                <div className="text-xs text-[#334155] mb-2 font-medium">Actividad reciente</div>

                {["Nuevo equipo agregado", "Reparación completada", "Mantenimiento programado"].map((item) => (
                    <div key={item} className="flex items-center gap-2 py-1">
                        <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                        <div className="text-xs text-[#64748B]">{item}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}