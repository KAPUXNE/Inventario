import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { useDrop, useDrag, DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Plus, X, Clock, User, AlertCircle, ChevronDown } from "lucide-react";
import { reparacionesMock } from "../shared/mockData";
import type { Reparacion } from "../shared/types";

const COLUMNS: { key: Reparacion['estado']; label: string; color: string; bg: string }[] = [
  { key: "Recibido", label: "Recibido", color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
  { key: "Diagnóstico", label: "Diagnóstico", color: "text-purple-700", bg: "bg-purple-50 border-purple-200" },
  { key: "En reparación", label: "En reparación", color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  { key: "Esperando refacciones", label: "Esperando refacciones", color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200" },
  { key: "Finalizado", label: "Finalizado", color: "text-green-700", bg: "bg-green-50 border-green-200" },
  { key: "Entregado", label: "Entregado", color: "text-gray-700", bg: "bg-gray-50 border-gray-200" },
];

const prioridadColors: Record<string, string> = {
  "Alta": "bg-red-100 text-red-700 border-red-200",
  "Media": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Baja": "bg-green-100 text-green-700 border-green-200",
};

const ITEM_TYPE = "REPARACION_CARD";

function KanbanCard({ reparacion, onMove, onClick }: { reparacion: Reparacion; onMove: (id: string, estado: Reparacion['estado']) => void; onClick: () => void }) {
  const [{ isDragging }, drag] = useDrag({
    type: ITEM_TYPE,
    item: { id: reparacion.id },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  return (
    <motion.div
      ref={drag as unknown as React.Ref<HTMLDivElement>}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-100 p-4 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${isDragging ? 'opacity-50' : ''}`}
      style={{ touchAction: 'none' }}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-bold text-[#2563EB]">{reparacion.id}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${prioridadColors[reparacion.prioridad]}`}>
          {reparacion.prioridad}
        </span>
      </div>
      <p className="text-sm font-semibold text-[#334155] mb-1">{reparacion.equipo}</p>
      <p className="text-xs text-[#64748B] mb-3 line-clamp-2">{reparacion.problemaReportado}</p>
      <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
        <div className="flex items-center gap-1">
          <User size={11} />
          <span className="truncate max-w-[80px]">{reparacion.tecnicoAsignado.split(' ')[0]}</span>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <Clock size={11} />
          <span>{reparacion.fechaIngreso}</span>
        </div>
      </div>
    </motion.div>
  );
}

function KanbanColumn({
  column,
  cards,
  onDrop,
  onCardClick,
}: {
  column: typeof COLUMNS[0];
  cards: Reparacion[];
  onDrop: (id: string, estado: Reparacion['estado']) => void;
  onCardClick: (r: Reparacion) => void;
}) {
  const [{ isOver }, drop] = useDrop({
    accept: ITEM_TYPE,
    drop: (item: { id: string }) => onDrop(item.id, column.key),
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  });

  return (
    <div
      ref={drop as unknown as React.Ref<HTMLDivElement>}
      className={`flex flex-col min-w-[220px] w-[220px] transition-all duration-200 ${isOver ? 'scale-[1.02]' : ''}`}
    >
      <div className={`flex items-center justify-between px-3 py-2 rounded-xl border mb-3 ${column.bg}`}>
        <span className={`text-xs font-semibold ${column.color}`}>{column.label}</span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${column.bg} ${column.color}`}>
          {cards.length}
        </span>
      </div>
      <div
        className={`flex flex-col gap-3 flex-1 min-h-[200px] rounded-xl p-2 transition-all duration-200 ${isOver ? 'bg-blue-50/50 ring-2 ring-[#2563EB]/20' : 'bg-transparent'}`}
      >
        <AnimatePresence>
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              reparacion={card}
              onMove={onDrop}
              onClick={() => onCardClick(card)}
            />
          ))}
        </AnimatePresence>
        {cards.length === 0 && (
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-8">
            <p className="text-xs text-[#CBD5E1]">Arrastra aquí</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ReparacionModal({ reparacion, onClose, onSave }: { reparacion: Partial<Reparacion> | null; onClose: () => void; onSave: (r: Reparacion) => void }) {
  const isNew = !reparacion?.id;
  const [form, setForm] = useState<Partial<Reparacion>>(reparacion || {});

  const handleChange = (key: keyof Reparacion, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.equipo || !form.problemaReportado) {
      toast.error("Completa los campos requeridos");
      return;
    }
    const nr: Reparacion = {
      id: form.id || `R${String(Date.now()).slice(-3)}`,
      equipoId: form.equipoId || "1",
      equipo: form.equipo || "",
      usuario: form.usuario || "Sin asignar",
      problemaReportado: form.problemaReportado || "",
      diagnostico: form.diagnostico,
      solucionAplicada: form.solucionAplicada,
      refacciones: form.refacciones,
      costo: form.costo,
      tecnicoAsignado: form.tecnicoAsignado || "Sin asignar",
      estado: (form.estado as Reparacion['estado']) || "Recibido",
      prioridad: (form.prioridad as Reparacion['prioridad']) || "Media",
      fechaIngreso: form.fechaIngreso || new Date().toISOString().split('T')[0],
    };
    onSave(nr);
    toast.success(isNew ? "Reparación registrada" : "Reparación actualizada");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {isNew ? "Registrar reparación" : `Reparación ${reparacion?.id}`}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-[#64748B]" /></button>
        </div>
        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: "equipo" as keyof Reparacion, label: "Equipo *" },
              { key: "usuario" as keyof Reparacion, label: "Usuario" },
              { key: "tecnicoAsignado" as keyof Reparacion, label: "Técnico asignado" },
              { key: "fechaIngreso" as keyof Reparacion, label: "Fecha de ingreso", type: "date" },
              { key: "prioridad" as keyof Reparacion, label: "Prioridad", options: ["Alta", "Media", "Baja"] },
              { key: "estado" as keyof Reparacion, label: "Estado", options: COLUMNS.map(c => c.key) },
              { key: "costo" as keyof Reparacion, label: "Costo (MXN)", type: "number" },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">{f.label}</label>
                {f.options ? (
                  <select
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  >
                    <option value="">Seleccionar...</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type={f.type || "text"}
                    value={(form[f.key] as string | number) || ""}
                    onChange={(e) => handleChange(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  />
                )}
              </div>
            ))}
            {[
              { key: "problemaReportado" as keyof Reparacion, label: "Problema reportado *" },
              { key: "diagnostico" as keyof Reparacion, label: "Diagnóstico" },
              { key: "solucionAplicada" as keyof Reparacion, label: "Solución aplicada" },
              { key: "refacciones" as keyof Reparacion, label: "Refacciones utilizadas" },
            ].map((f) => (
              <div key={f.key} className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#334155] mb-1.5">{f.label}</label>
                <textarea
                  value={(form[f.key] as string) || ""}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all resize-none"
                />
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

export function Reparaciones() {
  const [reparaciones, setReparaciones] = useState<Reparacion[]>(reparacionesMock);
  const [modal, setModal] = useState<Partial<Reparacion> | null | undefined>(undefined);
  const [selected, setSelected] = useState<Reparacion | null>(null);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');

  const handleDrop = useCallback((id: string, estado: Reparacion['estado']) => {
    setReparaciones((prev) =>
      prev.map((r) => r.id === id ? { ...r, estado } : r)
    );
    toast.success(`Reparación movida a: ${estado}`);
  }, []);

  const handleSave = (r: Reparacion) => {
    setReparaciones((prev) => {
      const idx = prev.findIndex((x) => x.id === r.id);
      if (idx >= 0) { const next = [...prev]; next[idx] = r; return next; }
      return [r, ...prev];
    });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Reparaciones</h1>
            <p className="text-[#64748B] text-sm">{reparaciones.length} reparaciones en total</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
              {(['kanban', 'list'] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-2 text-sm font-medium transition-colors capitalize ${view === v ? 'bg-[#2563EB] text-white' : 'text-[#64748B] hover:bg-[#F8FAFC]'}`}
                >
                  {v === 'kanban' ? 'Kanban' : 'Lista'}
                </button>
              ))}
            </div>
            <button
              onClick={() => setModal({})}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Nueva reparación</span>
            </button>
          </div>
        </div>

        {view === 'kanban' ? (
          <div className="flex-1 overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max h-full">
              {COLUMNS.map((col) => (
                <KanbanColumn
                  key={col.key}
                  column={col}
                  cards={reparaciones.filter((r) => r.estado === col.key)}
                  onDrop={handleDrop}
                  onCardClick={(r) => setSelected(r)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-[#F8FAFC]">
                  {["ID", "Equipo", "Usuario", "Problema", "Estado", "Prioridad", "Técnico", "Fecha"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#94A3B8] uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {reparaciones.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F8FAFC] transition-colors cursor-pointer" onClick={() => setSelected(r)}>
                    <td className="px-4 py-3 text-sm font-medium text-[#2563EB]">{r.id}</td>
                    <td className="px-4 py-3 text-sm font-medium text-[#334155]">{r.equipo}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B]">{r.usuario}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B] max-w-[200px] truncate">{r.problemaReportado}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">{r.estado}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full border font-medium ${prioridadColors[r.prioridad]}`}>{r.prioridad}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#64748B]">{r.tecnicoAsignado}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B]">{r.fechaIngreso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Detail panel */}
        <AnimatePresence>
          {selected && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
              >
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                  <div>
                    <h2 className="font-semibold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>{selected.id}</h2>
                    <p className="text-xs text-[#94A3B8]">{selected.equipo}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-[#64748B]" /></button>
                </div>
                <div className="overflow-y-auto flex-1 p-6 space-y-4">
                  <div className="flex gap-2">
                    <span className={`text-xs px-3 py-1 rounded-full border font-medium ${prioridadColors[selected.prioridad]}`}>{selected.prioridad}</span>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">{selected.estado}</span>
                  </div>
                  {[
                    { label: "Equipo", value: selected.equipo },
                    { label: "Usuario", value: selected.usuario },
                    { label: "Técnico asignado", value: selected.tecnicoAsignado },
                    { label: "Fecha de ingreso", value: selected.fechaIngreso },
                    { label: "Costo", value: selected.costo ? `$${selected.costo.toLocaleString()} MXN` : "—" },
                  ].map((f) => (
                    <div key={f.label}>
                      <p className="text-xs text-[#94A3B8]">{f.label}</p>
                      <p className="text-sm font-medium text-[#334155]">{f.value}</p>
                    </div>
                  ))}
                  {[
                    { label: "Problema reportado", value: selected.problemaReportado },
                    { label: "Diagnóstico", value: selected.diagnostico },
                    { label: "Solución aplicada", value: selected.solucionAplicada },
                    { label: "Refacciones", value: selected.refacciones },
                  ].filter(f => f.value).map((f) => (
                    <div key={f.label}>
                      <p className="text-xs text-[#94A3B8]">{f.label}</p>
                      <p className="text-sm text-[#334155]">{f.value}</p>
                    </div>
                  ))}
                  <div>
                    <p className="text-sm font-semibold text-[#334155] mb-3">Cambiar estado</p>
                    <div className="grid grid-cols-2 gap-2">
                      {COLUMNS.map((col) => (
                        <button
                          key={col.key}
                          onClick={() => { handleDrop(selected.id, col.key); setSelected(prev => prev ? { ...prev, estado: col.key } : null); }}
                          className={`py-2 px-3 rounded-xl text-xs font-medium transition-all border ${selected.estado === col.key ? col.bg + ' ' + col.color + ' border-current' : 'bg-[#F8FAFC] text-[#64748B] border-transparent hover:bg-gray-100'}`}
                        >
                          {col.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
                  <button
                    onClick={() => { setModal(selected); setSelected(null); }}
                    className="flex-1 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors"
                  >
                    Editar
                  </button>
                  <button onClick={() => setSelected(null)} className="flex-1 py-2.5 border border-[#E2E8F0] text-[#64748B] rounded-xl text-sm font-medium hover:bg-[#F8FAFC] transition-colors">
                    Cerrar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {modal !== undefined && (
            <ReparacionModal
              reparacion={modal}
              onClose={() => setModal(undefined)}
              onSave={handleSave}
            />
          )}
        </AnimatePresence>
      </div>
    </DndProvider>
  );
}
