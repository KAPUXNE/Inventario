export function ReparacionesPreview() {
    const columns = [
        {
            col: "Recibido",
            color: "bg-blue-100 text-blue-700",
            items: ["Dell Latitude", "Lenovo V15"],
        },
        {
            col: "En reparación",
            color: "bg-yellow-100 text-yellow-700",
            items: ["HP EliteBook"],
        },
        {
            col: "Finalizado",
            color: "bg-green-100 text-green-700",
            items: ["Dell OptiPlex"],
        },
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-xl p-4 h-full">
            <div className="text-xs font-medium text-[#334155] mb-3">Tablero Kanban</div>

            <div className="grid grid-cols-3 gap-2">
                {columns.map((column) => (
                    <div key={column.col} className="bg-white rounded-lg p-2 shadow-sm border border-gray-100">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${column.color} font-medium`}>
                            {column.col}
                        </span>

                        <div className="mt-2 space-y-1">
                            {column.items.map((item) => (
                                <div
                                    key={item}
                                    className="bg-[#F8FAFC] rounded p-2 text-xs text-[#334155] border border-gray-100"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}