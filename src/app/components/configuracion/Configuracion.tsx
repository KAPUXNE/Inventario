import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { Plus, Edit2, Trash2, X, Users, Shield, Tag, MapPin, CheckCircle, XCircle } from "lucide-react";
import { usuariosMock } from "../shared/mockData";
import type { Usuario } from "../shared/types";

const tabs = [
  { id: "usuarios", label: "Usuarios", icon: Users },
  { id: "roles", label: "Roles y permisos", icon: Shield },
  { id: "catalogos", label: "Catálogos", icon: Tag },
];

const rolColors: Record<string, string> = {
  "Administrador": "bg-purple-100 text-purple-700 border-purple-200",
  "Técnico": "bg-blue-100 text-blue-700 border-blue-200",
  "Consulta": "bg-gray-100 text-gray-600 border-gray-200",
};

const rolesInfo = [
  {
    nombre: "Administrador",
    desc: "Acceso completo a todas las funciones del sistema.",
    permisos: ["Gestionar usuarios", "Editar inventario", "Crear reparaciones", "Ver reportes", "Configurar catálogos", "Exportar datos"],
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
  {
    nombre: "Técnico",
    desc: "Puede gestionar reparaciones y mantenimientos asignados.",
    permisos: ["Ver inventario", "Crear reparaciones", "Editar reparaciones propias", "Ver reportes básicos"],
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    nombre: "Consulta",
    desc: "Solo puede consultar información del inventario.",
    permisos: ["Ver inventario", "Ver reparaciones", "Ver mantenimientos"],
    color: "bg-gray-50 border-gray-200",
    badge: "bg-gray-100 text-gray-600",
  },
];

const catalogos = {
  categorias: ["Laptop", "Desktop", "Workstation", "Servidor", "Monitor", "Impresora", "Red", "Tablets", "Accesorios"],
  marcas: ["Dell", "HP", "Lenovo", "Apple", "ASUS", "Acer", "MSI", "Samsung", "Cisco"],
  ubicaciones: ["Oficina Central", "Recursos Humanos", "Contabilidad", "Gerencia", "Diseño", "Data Center", "Ventas", "Marketing", "Almacén", "Dirección"],
  estados: ["Activo", "Inactivo", "En reparación", "En mantenimiento", "Dado de baja"],
};

function UserModal({ user, onClose, onSave }: { user: Partial<Usuario> | null; onClose: () => void; onSave: (u: Usuario) => void }) {
  const isNew = !user?.id;
  const [form, setForm] = useState<Partial<Usuario>>(user || { activo: true });

  const handleSubmit = () => {
    if (!form.nombre || !form.correo) {
      toast.error("Nombre y correo son requeridos");
      return;
    }
    onSave({
      id: form.id || `U${String(Date.now()).slice(-3)}`,
      nombre: form.nombre || "",
      correo: form.correo || "",
      rol: (form.rol as Usuario['rol']) || "Consulta",
      departamento: form.departamento || "",
      activo: form.activo ?? true,
    });
    toast.success(isNew ? "Usuario creado correctamente" : "Usuario actualizado");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {isNew ? "Agregar usuario" : "Editar usuario"}
          </h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} className="text-[#64748B]" /></button>
        </div>
        <div className="p-6 space-y-4">
          {[
            { key: "nombre" as keyof Usuario, label: "Nombre completo" },
            { key: "correo" as keyof Usuario, label: "Correo electrónico", type: "email" },
            { key: "departamento" as keyof Usuario, label: "Departamento" },
            { key: "rol" as keyof Usuario, label: "Rol", options: ["Administrador", "Técnico", "Consulta"] },
          ].map((f: any) => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-[#334155] mb-1.5">{f.label}</label>
              {f.options ? (
                <select
                  value={(form[f.key] as string) || ""}
                  onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                >
                  {f.options.map((o: string) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  type={f.type || "text"}
                  value={(form[f.key] as string) || ""}
                  onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                />
              )}
            </div>
          ))}
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-[#334155]">Usuario activo</label>
            <button
              onClick={() => setForm(p => ({ ...p, activo: !p.activo }))}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${form.activo ? 'bg-[#2563EB]' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${form.activo ? 'left-6' : 'left-0.5'}`} />
            </button>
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

export function Configuracion() {
  const [activeTab, setActiveTab] = useState("usuarios");
  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosMock);
  const [modal, setModal] = useState<Partial<Usuario> | null | undefined>(undefined);
  const [activeCatalog, setActiveCatalog] = useState<keyof typeof catalogos>("categorias");
  const [catalogData, setCatalogData] = useState(catalogos);
  const [newItem, setNewItem] = useState("");

  const handleSaveUser = (u: Usuario) => {
    setUsuarios(prev => {
      const idx = prev.findIndex(x => x.id === u.id);
      if (idx >= 0) { const n = [...prev]; n[idx] = u; return n; }
      return [u, ...prev];
    });
  };

  const handleDeleteUser = (id: string) => {
    setUsuarios(prev => prev.filter(u => u.id !== id));
    toast.success("Usuario eliminado");
  };

  const handleToggleActive = (id: string) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, activo: !u.activo } : u));
  };

  const addCatalogItem = () => {
    if (!newItem.trim()) return;
    setCatalogData(prev => ({ ...prev, [activeCatalog]: [...prev[activeCatalog], newItem.trim()] }));
    setNewItem("");
    toast.success("Elemento agregado al catálogo");
  };

  const removeCatalogItem = (item: string) => {
    setCatalogData(prev => ({ ...prev, [activeCatalog]: prev[activeCatalog].filter(i => i !== item) }));
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-bold text-[#1E3A8A]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem' }}>Configuración</h1>
        <p className="text-[#64748B] text-sm">Gestión de usuarios, roles y catálogos</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border border-gray-100 rounded-2xl p-1 mb-6 gap-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-[#2563EB] text-white shadow-sm"
                : "text-[#64748B] hover:text-[#334155] hover:bg-[#F8FAFC]"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* USUARIOS */}
        {activeTab === "usuarios" && (
          <motion.div key="usuarios" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-[#64748B]">{usuarios.length} usuarios en el sistema</p>
              <button
                onClick={() => setModal({})}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-all active:scale-95"
              >
                <Plus size={16} /> Agregar usuario
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-gray-100">
                    {["Usuario", "Correo", "Departamento", "Rol", "Estado", "Acciones"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {usuarios.map((u, i) => (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="hover:bg-[#F8FAFC] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">{u.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}</span>
                          </div>
                          <span className="text-sm font-medium text-[#334155]">{u.nombre}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#64748B]">{u.correo}</td>
                      <td className="px-4 py-3 text-sm text-[#64748B]">{u.departamento}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${rolColors[u.rol]}`}>{u.rol}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleToggleActive(u.id)} className="flex items-center gap-1.5 text-sm">
                          {u.activo
                            ? <><CheckCircle size={16} className="text-green-500" /><span className="text-green-600">Activo</span></>
                            : <><XCircle size={16} className="text-gray-400" /><span className="text-gray-500">Inactivo</span></>
                          }
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={() => setModal(u)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-[#94A3B8] hover:text-yellow-600 transition-colors">
                            <Edit2 size={15} />
                          </button>
                          <button onClick={() => handleDeleteUser(u.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-[#94A3B8] hover:text-red-600 transition-colors">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ROLES */}
        {activeTab === "roles" && (
          <motion.div key="roles" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            <div className="grid md:grid-cols-3 gap-6">
              {rolesInfo.map((rol, i) => (
                <motion.div
                  key={rol.nombre}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white rounded-2xl border p-6 ${rol.color}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${rol.badge}`}>{rol.nombre}</span>
                  </div>
                  <p className="text-sm text-[#64748B] mb-4">{rol.desc}</p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Permisos</p>
                    {rol.permisos.map((p, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-[#334155]">
                        <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                        {p}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CATÁLOGOS */}
        {activeTab === "catalogos" && (
          <motion.div key="catalogos" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Catalog selector */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-1 lg:col-span-1">
                {(Object.keys(catalogos) as (keyof typeof catalogos)[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCatalog(cat)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all text-sm font-medium capitalize ${
                      activeCatalog === cat ? "bg-[#2563EB] text-white" : "text-[#64748B] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    {cat}
                    <span className={`ml-2 text-xs ${activeCatalog === cat ? 'text-blue-200' : 'text-[#94A3B8]'}`}>
                      ({catalogData[cat].length})
                    </span>
                  </button>
                ))}
              </div>

              {/* Catalog content */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-semibold text-[#334155] capitalize">{activeCatalog}</h3>
                    <span className="text-sm text-[#94A3B8]">{catalogData[activeCatalog].length} elementos</span>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-3 mb-4">
                      <input
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addCatalogItem()}
                        placeholder="Agregar nuevo elemento..."
                        className="flex-1 px-3 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                      />
                      <button
                        onClick={addCatalogItem}
                        className="px-4 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-[#1E3A8A] transition-colors"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {catalogData[activeCatalog].map((item) => (
                        <div
                          key={item}
                          className="flex items-center justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2 group"
                        >
                          <span className="text-sm text-[#334155]">{item}</span>
                          <button
                            onClick={() => removeCatalogItem(item)}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-50 text-[#94A3B8] hover:text-red-500 transition-all"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal !== undefined && (
          <UserModal user={modal} onClose={() => setModal(undefined)} onSave={handleSaveUser} />
        )}
      </AnimatePresence>
    </div>
  );
}
