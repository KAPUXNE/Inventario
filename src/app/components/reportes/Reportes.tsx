import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Download, FileSpreadsheet, FileText, Filter, TrendingUp, TrendingDown } from "lucide-react";
import { repMensualData, inventarioCategorias, equiposMock, reparacionesMock } from "../shared/mockData";

const reportTypes = [
  { id: "inventario", label: "Inventario general", desc: "Lista completa de equipos", count: equiposMock.length },
  { id: "asignados", label: "Equipos asignados", desc: "Equipos con usuario asignado", count: equiposMock.filter(e => e.usuarioAsignado !== "Sin asignar").length },
  { id: "reparaciones", label: "En reparación", desc: "Equipos actualmente en reparación", count: reparacionesMock.filter(r => r.estado !== "Entregado").length },
  { id: "costos", label: "Costos de mantenimiento", desc: "Resumen de gastos acumulados", count: null },
  { id: "historial", label: "Historial de reparaciones", desc: "Todas las reparaciones registradas", count: reparacionesMock.length },
];

const costosData = [
  { mes: "Ene", preventivo: 2500, correctivo: 6000 },
  { mes: "Feb", preventivo: 3200, correctivo: 12000 },
  { mes: "Mar", preventivo: 2800, correctivo: 7000 },
  { mes: "Abr", preventivo: 4000, correctivo: 14400 },
  { mes: "May", preventivo: 3500, correctivo: 8600 },
  { mes: "Jun", preventivo: 1200, correctivo: 4300 },
];

export function Reportes() {
  const [activeReport, setActiveReport] = useState("inventario");
  const [fechaInicio, setFechaInicio] = useState("2024-01-01");
  const [fechaFin, setFechaFin] = useState("2024-06-30");

  const handleExport = (format: "excel" | "pdf") => {
    toast.success(`Exportando reporte "${reportTypes.find(r => r.id === activeReport)?.label}" en ${format.toUpperCase()}...`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Reportes</h1>
          <p className="text-[#64748B] text-sm">Análisis y exportación de datos</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleExport("excel")}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors active:scale-95"
          >
            <FileSpreadsheet size={16} />
            <span className="hidden sm:inline">Excel</span>
          </button>
          <button
            onClick={() => handleExport("pdf")}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors active:scale-95"
          >
            <FileText size={16} />
            <span className="hidden sm:inline">PDF</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 flex flex-wrap gap-4 items-center">
        <Filter size={16} className="text-[#94A3B8]" />
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#64748B]">Desde:</label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#64748B]">Hasta:</label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]"
          />
        </div>
        <button className="px-4 py-2 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors">
          Aplicar filtros
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Report selector */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2">
            <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider px-2 mb-3">Tipo de reporte</p>
            {reportTypes.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveReport(r.id)}
                className={`w-full text-left px-3 py-3 rounded-xl transition-all duration-200 ${activeReport === r.id ? 'bg-[#2563EB] text-white' : 'hover:bg-[#F8FAFC] text-[#334155]'}`}
              >
                <div className="text-sm font-medium">{r.label}</div>
                <div className={`text-xs mt-0.5 ${activeReport === r.id ? 'text-blue-200' : 'text-[#94A3B8]'}`}>{r.desc}</div>
                {r.count !== null && (
                  <div className={`text-lg font-bold mt-1 ${activeReport === r.id ? 'text-white' : 'text-[#1E3A8A]'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {r.count}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="lg:col-span-3 space-y-6">
          {/* Main chart */}
          <motion.div
            key={activeReport}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl border border-gray-100 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-[#334155]">{reportTypes.find(r => r.id === activeReport)?.label}</h3>
                <p className="text-xs text-[#94A3B8]">Período: {fechaInicio} al {fechaFin}</p>
              </div>
              <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                <TrendingUp size={16} />
                <span>+12%</span>
              </div>
            </div>

            {activeReport === "costos" ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={costosData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }}
                    formatter={(v: number) => `$${v.toLocaleString()}`}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="preventivo" fill="#2563EB" radius={[4, 4, 0, 0]} name="Preventivo" barSize={20} />
                  <Bar dataKey="correctivo" fill="#1E3A8A" radius={[4, 4, 0, 0]} name="Correctivo" barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            ) : activeReport === "inventario" ? (
              <div className="flex items-center gap-8">
                <ResponsiveContainer width="50%" height={240}>
                  <PieChart>
                    <Pie data={inventarioCategorias} cx="50%" cy="50%" outerRadius={100} paddingAngle={3} dataKey="value">
                      {inventarioCategorias.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3">
                  {inventarioCategorias.map((c, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                      <div className="flex-1 text-sm text-[#64748B]">{c.name}</div>
                      <div className="text-sm font-semibold text-[#334155]">{c.value}</div>
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${(c.value / 12) * 100}%`, backgroundColor: c.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={repMensualData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }} />
                  <Line type="monotone" dataKey="reparaciones" stroke="#2563EB" strokeWidth={2.5} dot={{ fill: '#2563EB', r: 4 }} name="Reparaciones" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Summary table */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-[#334155]">Datos detallados</h3>
            </div>
            <div className="overflow-x-auto">
              {activeReport === "inventario" || activeReport === "asignados" ? (
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F8FAFC]">
                      {["Código", "Equipo", "Categoría", "Estado", "Ubicación"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {equiposMock
                      .filter(e => activeReport === "asignados" ? e.usuarioAsignado !== "Sin asignar" : true)
                      .map((e) => (
                        <tr key={e.id} className="hover:bg-[#F8FAFC]">
                          <td className="px-4 py-3 text-sm font-medium text-[#2563EB]">{e.codigo}</td>
                          <td className="px-4 py-3 text-sm text-[#334155]">{e.marca} {e.modelo}</td>
                          <td className="px-4 py-3 text-sm text-[#64748B]">{e.categoria}</td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full ${e.estado === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{e.estado}</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-[#64748B]">{e.ubicacion}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F8FAFC]">
                      {["ID", "Equipo", "Problema", "Estado", "Técnico", "Costo"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {reparacionesMock.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-3 text-sm font-medium text-[#2563EB]">{r.id}</td>
                        <td className="px-4 py-3 text-sm text-[#334155]">{r.equipo}</td>
                        <td className="px-4 py-3 text-sm text-[#64748B] max-w-[160px] truncate">{r.problemaReportado}</td>
                        <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{r.estado}</span></td>
                        <td className="px-4 py-3 text-sm text-[#64748B]">{r.tecnicoAsignado}</td>
                        <td className="px-4 py-3 text-sm text-[#334155]">{r.costo ? `$${r.costo.toLocaleString()}` : "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
