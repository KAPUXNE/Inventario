import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  Search, Plus, Filter, Download, Upload, QrCode, Edit2, Trash2,
  X, ChevronUp, ChevronDown, Eye, Monitor
} from "lucide-react";
import { equiposMock } from "../shared/mockData";
import type { Equipo } from "../shared/types";

const estadoColors: Record<string, string> = {
  "Activo": "bg-green-100 text-green-700 border-green-200",
  "Inactivo": "bg-gray-100 text-gray-600 border-gray-200",
  "En reparación": "bg-red-100 text-red-700 border-red-200",
  "En mantenimiento": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Dado de baja": "bg-red-100 text-red-600 border-red-200",
};

const categorias = ["Todas", "Laptop", "Desktop", "Workstation", "Servidor", "Monitor", "Impresora", "Red"];
const estados = ["Todos", "Activo", "Inactivo", "En reparación", "En mantenimiento", "Dado de baja"];

type SortKey = keyof Equipo;

function QRModal({ equipo, onClose }: { equipo: Equipo; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-2xl p-6 w-80 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#334155]">Código QR</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={18} className="text-[#64748B]" />
          </button>
        </div>
        <p className="text-sm text-[#64748B] mb-4">{equipo.codigo} · {equipo.modelo}</p>
        {/* Simulated QR */}
        <div className="bg-white border-2 border-[#1E3A8A] rounded-xl p-4 mb-4 mx-auto w-48 h-48 flex items-center justify-center">
          <div className="grid grid-cols-7 gap-0.5 w-full h-full">
            {Array.from({ length: 49 }, (_, i) => {
              const seed = (i * 17 + equipo.id.charCodeAt(0) * 13) % 3;
              return (
                <div
                  key={i}
                  className="rounded-sm"
                  style={{ backgroundColor: seed === 0 ? '#1E3A8A' : 'transparent', aspectRatio: '1' }}
                />
              );
            })}
          </div>
        </div>
        <p className="text-xs text-center text-[#94A3B8] mb-4">{equipo.numeroInventario}</p>
        <button
          onClick={() => { toast.success("QR descargado correctamente"); onClose(); }}
          className="w-full py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors"
        >
          Descargar QR
        </button>
      </motion.div>
    </div>
  );
}

function EquipoModal({ equipo, onClose, onSave }: { equipo: Partial<Equipo> | null; onClose: () => void; onSave: (e: Equipo) => void }) {
  const isNew = !equipo?.id;
  const [form, setForm] = useState<Partial<Equipo>>(equipo || {});

  const handleChange = (key: keyof Equipo, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.marca || !form.modelo || !form.categoria) {
      toast.error("Completa los campos requeridos");
      return;
    }
    const newEquipo: Equipo = {
      id: form.id || String(Date.now()),
      codigo: form.codigo || `EQ-${String(Date.now()).slice(-3)}`,
      numeroInventario: form.numeroInventario || `INV-2024-${String(Date.now()).slice(-3)}`,
      numeroSerie: form.numeroSerie || "",
      marca: form.marca || "",
      modelo: form.modelo || "",
      categoria: form.categoria || "Laptop",
      usuarioAsignado: form.usuarioAsignado || "Sin asignar",
      ubicacion: form.ubicacion || "",
      estado: (form.estado as Equipo['estado']) || "Activo",
      fechaCompra: form.fechaCompra || new Date().toISOString().split('T')[0],
      observaciones: form.observaciones,
    };
    onSave(newEquipo);
    toast.success(isNew ? "Equipo registrado correctamente" : "Equipo actualizado correctamente");
    onClose();
  };

  const fields: { key: keyof Equipo; label: string; type?: string; options?: string[] }[] = [
    { key: "numeroInventario", label: "Número de inventario" },
    { key: "numeroSerie", label: "Número de serie" },
    { key: "marca", label: "Marca" },
    { key: "modelo", label: "Modelo" },
    { key: "categoria", label: "Categoría", options: ["Laptop", "Desktop", "Workstation", "Servidor", "Monitor", "Impresora", "Red"] },
    { key: "usuarioAsignado", label: "Usuario asignado" },
    { key: "ubicacion", label: "Ubicación" },
    { key: "fechaCompra", label: "Fecha de compra", type: "date" },
    { key: "estado", label: "Estado", options: ["Activo", "Inactivo", "En reparación", "En mantenimiento", "Dado de baja"] },
    { key: "observaciones", label: "Observaciones" },
  ];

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
            {isNew ? "Registrar equipo" : "Editar equipo"}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={18} className="text-[#64748B]" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((f) => (
              <div key={f.key} className={f.key === "observaciones" ? "sm:col-span-2" : ""}>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">{f.label}</label>
                {f.options ? (
                  <select
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  >
                    <option value="">Seleccionar...</option>
                    {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : f.key === "observaciones" ? (
                  <textarea
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all resize-none"
                  />
                ) : (
                  <input
                    type={f.type || "text"}
                    value={(form[f.key] as string) || ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 py-2.5 border border-[#E2E8F0] text-[#64748B] rounded-xl text-sm font-medium hover:bg-[#F8FAFC] transition-colors">
            Cancelar
          </button>
          <button onClick={handleSubmit} className="flex-1 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors">
            Guardar equipo
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function Inventario() {
  const [equipos, setEquipos] = useState<Equipo[]>(equiposMock);
  const [search, setSearch] = useState("");
  const [categoriaFilter, setCategoriaFilter] = useState("Todas");
  const [estadoFilter, setEstadoFilter] = useState("Todos");
  const [sortKey, setSortKey] = useState<SortKey>("codigo");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [modalEquipo, setModalEquipo] = useState<Partial<Equipo> | null | undefined>(undefined);
  const [qrEquipo, setQrEquipo] = useState<Equipo | null>(null);
  const [detailEquipo, setDetailEquipo] = useState<Equipo | null>(null);

  const filtered = equipos
    .filter((e) => {
      const q = search.toLowerCase();
      const matchSearch = !q || [e.codigo, e.marca, e.modelo, e.numeroInventario, e.numeroSerie, e.usuarioAsignado, e.ubicacion].some(v => v.toLowerCase().includes(q));
      const matchCat = categoriaFilter === "Todas" || e.categoria === categoriaFilter;
      const matchEst = estadoFilter === "Todos" || e.estado === estadoFilter;
      return matchSearch && matchCat && matchEst;
    })
    .sort((a, b) => {
      const av = a[sortKey] as string;
      const bv = b[sortKey] as string;
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const handleSave = (equipo: Equipo) => {
    setEquipos(prev => {
      const idx = prev.findIndex(e => e.id === equipo.id);
      if (idx >= 0) { const next = [...prev]; next[idx] = equipo; return next; }
      return [equipo, ...prev];
    });
  };

  const handleDelete = (id: string) => {
    setEquipos(prev => prev.filter(e => e.id !== id));
    toast.success("Equipo eliminado del inventario");
  };

  const SortIcon = ({ k }: { k: SortKey }) => (
    <span className="ml-1 inline-flex flex-col" style={{ lineHeight: 0 }}>
      <ChevronUp size={10} className={sortKey === k && sortDir === "asc" ? "text-[#2563EB]" : "text-[#CBD5E1]"} />
      <ChevronDown size={10} className={sortKey === k && sortDir === "desc" ? "text-[#2563EB]" : "text-[#CBD5E1]"} />
    </span>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Inventario</h1>
          <p className="text-[#64748B] text-sm">{equipos.length} equipos registrados</p>
        </div>
        <button
          onClick={() => setModalEquipo({})}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Agregar equipo</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 flex-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2">
            <Search size={16} className="text-[#94A3B8] flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar equipo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-[#334155] placeholder-[#94A3B8] focus:outline-none"
            />
          </div>
          <select
            value={categoriaFilter}
            onChange={(e) => setCategoriaFilter(e.target.value)}
            className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none focus:border-[#2563EB] transition-all"
          >
            {categorias.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select
            value={estadoFilter}
            onChange={(e) => setEstadoFilter(e.target.value)}
            className="px-3 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-[#334155] focus:outline-none focus:border-[#2563EB] transition-all"
          >
            {estados.map((e) => <option key={e}>{e}</option>)}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => toast.success("Exportando a Excel...")}
              className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-xl text-sm font-medium hover:bg-green-100 transition-colors"
            >
              <Download size={15} /> Excel
            </button>
            <button
              onClick={() => toast.success("Importando desde Excel...")}
              className="flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0] rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              <Upload size={15} /> Importar
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-[#F8FAFC]">
                {[
                  { key: "codigo" as SortKey, label: "Código" },
                  { key: "numeroInventario" as SortKey, label: "Inventario" },
                  { key: "marca" as SortKey, label: "Marca / Modelo" },
                  { key: "categoria" as SortKey, label: "Categoría" },
                  { key: "usuarioAsignado" as SortKey, label: "Usuario" },
                  { key: "ubicacion" as SortKey, label: "Ubicación" },
                  { key: "estado" as SortKey, label: "Estado" },
                ].map(({ key, label }) => (
                  <th
                    key={key}
                    onClick={() => toggleSort(key)}
                    className="px-4 py-3 text-left text-xs font-semibold text-[#94A3B8] uppercase tracking-wider cursor-pointer hover:text-[#334155] select-none whitespace-nowrap"
                  >
                    {label}<SortIcon k={key} />
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {filtered.map((equipo, i) => (
                  <motion.tr
                    key={equipo.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-[#2563EB]">{equipo.codigo}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B] whitespace-nowrap">{equipo.numeroInventario}</td>
                    <td className="px-4 py-3">
                      <div className="text-sm font-medium text-[#334155]">{equipo.marca}</div>
                      <div className="text-xs text-[#94A3B8]">{equipo.modelo}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#64748B] whitespace-nowrap">{equipo.categoria}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B] whitespace-nowrap">{equipo.usuarioAsignado}</td>
                    <td className="px-4 py-3 text-sm text-[#64748B] whitespace-nowrap">{equipo.ubicacion}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${estadoColors[equipo.estado] || ""}`}>
                        {equipo.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setDetailEquipo(equipo)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 text-[#94A3B8] hover:text-[#2563EB] transition-colors"
                          title="Ver detalle"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          onClick={() => setQrEquipo(equipo)}
                          className="p-1.5 rounded-lg hover:bg-purple-50 text-[#94A3B8] hover:text-purple-600 transition-colors"
                          title="Ver QR"
                        >
                          <QrCode size={15} />
                        </button>
                        <button
                          onClick={() => setModalEquipo(equipo)}
                          className="p-1.5 rounded-lg hover:bg-yellow-50 text-[#94A3B8] hover:text-yellow-600 transition-colors"
                          title="Editar"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(equipo.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-[#94A3B8] hover:text-red-600 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Monitor size={40} className="text-[#CBD5E1] mx-auto mb-3" />
              <p className="text-[#94A3B8] text-sm">No se encontraron equipos</p>
            </div>
          )}
        </div>
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-[#94A3B8]">Mostrando {filtered.length} de {equipos.length} equipos</span>
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {detailEquipo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                  <h2 className="font-semibold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>{detailEquipo.codigo}</h2>
                  <p className="text-xs text-[#94A3B8]">{detailEquipo.marca} {detailEquipo.modelo}</p>
                </div>
                <button onClick={() => setDetailEquipo(null)} className="p-1.5 hover:bg-gray-100 rounded-lg">
                  <X size={18} className="text-[#64748B]" />
                </button>
              </div>
              <div className="overflow-y-auto flex-1 p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Número de inventario", value: detailEquipo.numeroInventario },
                    { label: "Número de serie", value: detailEquipo.numeroSerie },
                    { label: "Categoría", value: detailEquipo.categoria },
                    { label: "Estado", value: detailEquipo.estado },
                    { label: "Usuario asignado", value: detailEquipo.usuarioAsignado },
                    { label: "Ubicación", value: detailEquipo.ubicacion },
                    { label: "Fecha de compra", value: detailEquipo.fechaCompra },
                  ].map((f, i) => (
                    <div key={i}>
                      <p className="text-xs text-[#94A3B8] mb-0.5">{f.label}</p>
                      <p className="text-sm font-medium text-[#334155]">{f.value}</p>
                    </div>
                  ))}
                </div>
                {detailEquipo.observaciones && (
                  <div>
                    <p className="text-xs text-[#94A3B8] mb-0.5">Observaciones</p>
                    <p className="text-sm text-[#334155]">{detailEquipo.observaciones}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-[#334155] mb-3">Historial de actividad</p>
                  <div className="space-y-3">
                    {[
                      { fecha: "2024-06-01", desc: "Equipo ingresado al inventario", tipo: "entrada" },
                      { fecha: "2024-05-15", desc: "Asignado a usuario", tipo: "asignacion" },
                    ].map((h, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 flex-shrink-0"></div>
                        <div>
                          <p className="text-sm text-[#334155]">{h.desc}</p>
                          <p className="text-xs text-[#94A3B8]">{h.fecha}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* QR Modal */}
      <AnimatePresence>
        {qrEquipo && <QRModal equipo={qrEquipo} onClose={() => setQrEquipo(null)} />}
      </AnimatePresence>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalEquipo !== undefined && (
          <EquipoModal
            equipo={modalEquipo}
            onClose={() => setModalEquipo(undefined)}
            onSave={handleSave}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
