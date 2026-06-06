import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { Plus, X, Calendar, CheckCircle, Clock, AlertCircle, Filter } from "lucide-react";
import { mantenimientosMock } from "../shared/mockData";
import type { Mantenimiento } from "../shared/types";

const estadoConfig: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  "Pendiente": { label: "Pendiente", color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: Clock },
  "En proceso": { label: "En proceso", color: "bg-blue-100 text-blue-700 border-blue-200", icon: AlertCircle },
  "Completado": { label: "Completado", color: "bg-green-100 text-green-700 border-green-200", icon: CheckCircle },
};

function MantenimientoModal({ mant, onClose, onSave }: { mant: Partial<Mantenimiento> | null; onClose: () => void; onSave: (m: Mantenimiento) => void }) {
  const isNew = !mant?.id;
  const [form, setForm] = useState<Partial<Mantenimiento>>(mant || {});

  const handleSubmit = () => {
    if (!form.equipo || !form.descripcion || !form.fechaProgramada) {
      toast.error("Completa los campos requeridos");
      return;
    }
    const nm: Mantenimiento = {
      id: form.id || `M${String(Date.now()).slice(-3)}`,
      equipoId: form.equipoId || "1",
      equipo: form.equipo || "",
      tipo: (form.tipo as Mantenimiento['tipo']) || "Preventivo",
      descripcion: form.descripcion || "",
      fechaProgramada: form.fechaProgramada || "",
      fechaRealizada: form.fechaRealizada,
      tecnico: form.tecnico || "Sin asignar",
      estado: (form.estado as Mantenimiento['estado']) || "Pendiente",
      costo: form.costo,
    };
    onSave(nm);
    toast.success(isNew ? "Mantenimiento programado" : "Mantenimiento actualizado");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {isNew ? "Programar mantenimiento" : "Editar mantenimiento"}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-[#64748B]" /></button>
        </div>
        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-2 gap-4">
            {[
              { key: "equipo" as keyof Mantenimiento, label: "Equipo *", span: 2 },
              { key: "tipo" as keyof Mantenimiento, label: "Tipo", options: ["Preventivo", "Correctivo"] },
              { key: "tecnico" as keyof Mantenimiento, label: "Técnico" },
              { key: "fechaProgramada" as keyof Mantenimiento, label: "Fecha programada *", type: "date" },
              { key: "fechaRealizada" as keyof Mantenimiento, label: "Fecha realizada", type: "date" },
              { key: "estado" as keyof Mantenimiento, label: "Estado", options: ["Pendiente", "En proceso", "Completado"] },
              { key: "costo" as keyof Mantenimiento, label: "Costo (MXN)", type: "number" },
              { key: "descripcion" as keyof Mantenimiento, label: "Descripción *", span: 2, textarea: true },
            ].map((f: any) => (
              <div key={f.key} className={f.span === 2 ? "col-span-2" : ""}>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">{f.label}</label>
                {f.options ? (
                  <select
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  >
                    <option value="">Seleccionar...</option>
                    {f.options.map((o: string) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.textarea ? (
                  <textarea
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all resize-none"
                  />
                ) : (
                  <input
                    type={f.type || "text"}
                    value={(form[f.key] as string | number) || ""}
                    onChange={(e) => setForm(p => ({ ...p, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value }))}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 py-2.5 border border-[#E2E8F0] text-[#64748B] rounded-xl text-sm font-medium hover:bg-[#F8FAFC] transition-colors">Cancelar</button>
          <button onClick={handleSubmit} className="flex-1 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors">Guardar</button>
        </div>
      </motion.div>
    </div>
  );
}

export function Mantenimientos() {
  const [items, setItems] = useState<Mantenimiento[]>(mantenimientosMock);
  const [modal, setModal] = useState<Partial<Mantenimiento> | null | undefined>(undefined);
  const [tipoFilter, setTipoFilter] = useState<string>("Todos");
  const [estadoFilter, setEstadoFilter] = useState<string>("Todos");

  const filtered = items.filter((m) => {
    const matchTipo = tipoFilter === "Todos" || m.tipo === tipoFilter;
    const matchEst = estadoFilter === "Todos" || m.estado === estadoFilter;
    return matchTipo && matchEst;
  });

  const handleSave = (m: Mantenimiento) => {
    setItems(prev => {
      const idx = prev.findIndex(x => x.id === m.id);
      if (idx >= 0) { const n = [...prev]; n[idx] = m; return n; }
      return [m, ...prev];
    });
  };

  const handleComplete = (id: string) => {
    setItems(prev => prev.map(m => m.id === id ? { ...m, estado: "Completado" as const, fechaRealizada: new Date().toISOString().split('T')[0] } : m));
    toast.success("Mantenimiento marcado como completado");
  };

  const pending = items.filter(m => m.estado === "Pendiente").length;
  const inProcess = items.filter(m => m.estado === "En proceso").length;
  const completed = items.filter(m => m.estado === "Completado").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Mantenimientos</h1>
          <p className="text-[#64748B] text-sm">{items.length} mantenimientos registrados</p>
        </div>
        <button
          onClick={() => setModal({})}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Programar</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Pendientes", value: pending, icon: Clock, color: "bg-yellow-50", iconColor: "text-yellow-600" },
          { label: "En proceso", value: inProcess, icon: AlertCircle, color: "bg-blue-50", iconColor: "text-blue-600" },
          { label: "Completados", value: completed, icon: CheckCircle, color: "bg-green-50", iconColor: "text-green-600" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`${s.color} rounded-2xl p-4 flex items-center gap-4`}
          >
            <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center`}>
              <s.icon size={20} className={s.iconColor} />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>{s.value}</div>
              <div className="text-xs text-[#64748B]">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4 flex flex-wrap gap-3 items-center">
        <Filter size={16} className="text-[#94A3B8]" />
        <select
          value={tipoFilter}
          onChange={(e) => setTipoFilter(e.target.value)}
          className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none"
        >
          {["Todos", "Preventivo", "Correctivo"].map(t => <option key={t}>{t}</option>)}
        </select>
        <select
          value={estadoFilter}
          onChange={(e) => setEstadoFilter(e.target.value)}
          className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none"
        >
          {["Todos", "Pendiente", "En proceso", "Completado"].map(e => <option key={e}>{e}</option>)}
        </select>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {filtered.map((m, i) => {
            const cfg = estadoConfig[m.estado];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium flex items-center gap-1 ${cfg.color}`}>
                    <Icon size={11} /> {m.estado}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${m.tipo === "Preventivo" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                    {m.tipo}
                  </span>
                </div>
                <h3 className="font-semibold text-[#334155] mb-1">{m.equipo}</h3>
                <p className="text-sm text-[#64748B] mb-4 line-clamp-2">{m.descripcion}</p>
                <div className="space-y-1.5 text-xs text-[#94A3B8] mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} />
                    <span>Programado: {m.fechaProgramada}</span>
                  </div>
                  {m.fechaRealizada && (
                    <div className="flex items-center gap-2">
                      <CheckCircle size={12} className="text-green-500" />
                      <span>Realizado: {m.fechaRealizada}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <span>Técnico: {m.tecnico}</span>
                  </div>
                  {m.costo && (
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[#334155]">Costo: ${m.costo.toLocaleString()} MXN</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  {m.estado !== "Completado" && (
                    <button
                      onClick={() => handleComplete(m.id)}
                      className="flex-1 py-2 bg-green-50 text-green-700 rounded-xl text-xs font-medium hover:bg-green-100 transition-colors"
                    >
                      Completar
                    </button>
                  )}
                  <button
                    onClick={() => setModal(m)}
                    className="flex-1 py-2 border border-[#E2E8F0] text-[#64748B] rounded-xl text-xs font-medium hover:bg-[#F8FAFC] transition-colors"
                  >
                    Editar
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {modal !== undefined && (
          <MantenimientoModal mant={modal} onClose={() => setModal(undefined)} onSave={handleSave} />
        )}
      </AnimatePresence>
    </div>
  );
}
