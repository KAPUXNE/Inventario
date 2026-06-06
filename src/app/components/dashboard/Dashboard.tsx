import { motion } from "motion/react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  Monitor, Wrench, Users, AlertTriangle, CheckCircle, DollarSign,
  TrendingUp, Package, Activity
} from "lucide-react";
import { actividadMock, repMensualData, inventarioCategorias, equiposPorUbicacion } from "../shared/mockData";

const kpis = [
  { label: "Total de equipos", value: "12", icon: Package, iconColor: "#2563EB", bg: "bg-blue-50", trend: "+2 este mes" },
  { label: "Equipos activos", value: "9", icon: CheckCircle, iconColor: "#22C55E", bg: "bg-green-50", trend: "75% del total" },
  { label: "Equipos asignados", value: "10", icon: Users, iconColor: "#7C3AED", bg: "bg-purple-50", trend: "83% del total" },
  { label: "En reparación", value: "3", icon: Wrench, iconColor: "#EF4444", bg: "bg-red-50", trend: "2 urgentes" },
  { label: "Mant. pendientes", value: "2", icon: AlertTriangle, iconColor: "#EAB308", bg: "bg-yellow-50", trend: "Esta semana" },
  { label: "Costos acumulados", value: "$24.5K", icon: DollarSign, iconColor: "#0891B2", bg: "bg-cyan-50", trend: "Junio 2024" },
];

const actividadIcons: Record<string, { icon: typeof Monitor; color: string }> = {
  equipo_nuevo: { icon: Package, color: "text-blue-600 bg-blue-50" },
  equipo_modificado: { icon: Monitor, color: "text-purple-600 bg-purple-50" },
  reparacion_creada: { icon: Wrench, color: "text-orange-600 bg-orange-50" },
  equipo_entregado: { icon: CheckCircle, color: "text-green-600 bg-green-50" },
  mantenimiento: { icon: Activity, color: "text-cyan-600 bg-cyan-50" },
};

export function Dashboard() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Dashboard</h1>
        <p className="text-[#64748B] text-sm">Resumen general del sistema · Junio 2024</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4, boxShadow: "0 12px 24px rgba(0,0,0,0.08)" }}
            className="bg-white rounded-2xl p-4 border border-gray-100 transition-all duration-200 cursor-default"
          >
            <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center mb-3`}>
              <kpi.icon size={18} style={{ color: kpi.iconColor }} />
            </div>
            <div className="text-2xl font-bold text-[#1E3A8A] mb-0.5" style={{ fontFamily: "'Poppins', sans-serif" }}>{kpi.value}</div>
            <div className="text-xs font-medium text-[#334155]">{kpi.label}</div>
            <div className="text-xs text-[#94A3B8] mt-1">{kpi.trend}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Bar chart - reparaciones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-[#334155]">Reparaciones mensuales</h3>
              <p className="text-xs text-[#94A3B8]">Primeros 6 meses del año</p>
            </div>
            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <TrendingUp size={14} />
              <span>-50% este mes</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={repMensualData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }}
                cursor={{ fill: '#F8FAFC' }}
              />
              <Bar dataKey="reparaciones" fill="#2563EB" radius={[6, 6, 0, 0]} name="Reparaciones" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie chart - categorías */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-6 border border-gray-100"
        >
          <div className="mb-6">
            <h3 className="font-semibold text-[#334155]">Inventario por categoría</h3>
            <p className="text-xs text-[#94A3B8]">Distribución de equipos</p>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie
                  data={inventarioCategorias}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {inventarioCategorias.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {inventarioCategorias.map((cat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-xs text-[#64748B] flex-1">{cat.name}</span>
                  <span className="text-xs font-semibold text-[#334155]">{cat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Line chart - costos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-gray-100"
        >
          <div className="mb-6">
            <h3 className="font-semibold text-[#334155]">Costos de mantenimiento</h3>
            <p className="text-xs text-[#94A3B8]">Gasto acumulado en MXN</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={repMensualData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }}
                formatter={(v: number) => [`$${v.toLocaleString()}`, 'Costo']}
              />
              <Line
                type="monotone"
                dataKey="costo"
                stroke="#2563EB"
                strokeWidth={2.5}
                dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
                name="Costo"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar chart - ubicaciones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-2xl p-6 border border-gray-100"
        >
          <div className="mb-6">
            <h3 className="font-semibold text-[#334155]">Equipos por ubicación</h3>
            <p className="text-xs text-[#94A3B8]">Distribución por área</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={equiposPorUbicacion} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="ubicacion"
                tick={{ fontSize: 10, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                width={100}
              />
              <Tooltip contentStyle={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="equipos" fill="#1E3A8A" radius={[0, 4, 4, 0]} name="Equipos" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-[#334155]">Actividad reciente</h3>
            <p className="text-xs text-[#94A3B8]">Últimas acciones en el sistema</p>
          </div>
          <Activity size={18} className="text-[#94A3B8]" />
        </div>
        <div className="space-y-4">
          {actividadMock.map((act, i) => {
            const config = actividadIcons[act.tipo] || actividadIcons.equipo_nuevo;
            const Icon = config.icon;
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-start gap-3"
              >
                <div className={`w-9 h-9 rounded-xl ${config.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#334155] leading-snug">{act.descripcion}</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">{act.usuario} · {act.fecha}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
