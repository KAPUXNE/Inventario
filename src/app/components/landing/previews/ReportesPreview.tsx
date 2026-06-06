import { BarChart3 } from "lucide-react";

export function ReportesPreview() {
    return (
        <div className="bg-[#F8FAFC] rounded-xl p-4 h-full">
            <div className="flex gap-2 mb-3">
                {["Excel", "PDF"].map((format, i) => (
                    <div
                        key={format}
                        className={`h-7 px-3 rounded-lg text-xs flex items-center font-medium ${i === 0 ? "bg-green-500 text-white" : "bg-red-500 text-white"
                            }`}
                    >
                        {format}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
                {["Inventario general", "Equipos asignados", "Costos", "Historial"].map((report) => (
                    <div key={report} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded bg-[#2563EB]/10 flex items-center justify-center">
                                <BarChart3 size={12} className="text-[#2563EB]" />
                            </div>

                            <span className="text-xs font-medium text-[#334155]">{report}</span>
                        </div>

                        <div className="h-8 bg-[#F8FAFC] rounded flex items-end gap-0.5 p-1">
                            {[3, 5, 4, 7, 5].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-[#2563EB]/40 rounded-sm"
                                    style={{ height: `${h * 12}%` }}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}