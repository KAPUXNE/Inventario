export function InventarioPreview() {
    const rows = ["Dell Latitude 5520", "HP EliteBook 840", "Lenovo ThinkPad T14", "Apple MacBook Pro"];

    return (
        <div className="bg-[#F8FAFC] rounded-xl p-4 h-full">
            <div className="flex gap-2 mb-4">
                <div className="flex-1 h-8 bg-white border border-gray-200 rounded-lg flex items-center px-3">
                    <div className="w-24 h-2 bg-gray-200 rounded" />
                </div>

                <div className="h-8 px-4 bg-[#2563EB] rounded-lg flex items-center">
                    <div className="w-16 h-2 bg-white/80 rounded" />
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-[#1E3A8A]/5 text-xs font-medium text-[#334155]">
                    <span>Equipo</span>
                    <span>Estado</span>
                    <span>Usuario</span>
                </div>

                {rows.map((row, i) => (
                    <div
                        key={row}
                        className="grid grid-cols-3 gap-2 px-3 py-2 border-t border-gray-50 text-xs text-[#64748B]"
                    >
                        <span className="truncate">{row}</span>
                        <span>
                            <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs">
                                Activo
                            </span>
                        </span>
                        <span className="truncate">Usuario {i + 1}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}