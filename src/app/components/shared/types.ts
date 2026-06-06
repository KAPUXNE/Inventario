export interface Equipo {
  id: string;
  codigo: string;
  numeroInventario: string;
  numeroSerie: string;
  marca: string;
  modelo: string;
  categoria: string;
  usuarioAsignado: string;
  ubicacion: string;
  estado: 'Activo' | 'Inactivo' | 'En reparación' | 'En mantenimiento' | 'Dado de baja';
  fechaCompra: string;
  observaciones?: string;
}

export interface Reparacion {
  id: string;
  equipoId: string;
  equipo: string;
  usuario: string;
  problemaReportado: string;
  diagnostico?: string;
  solucionAplicada?: string;
  refacciones?: string;
  costo?: number;
  tecnicoAsignado: string;
  estado: 'Recibido' | 'Diagnóstico' | 'En reparación' | 'Esperando refacciones' | 'Finalizado' | 'Entregado';
  prioridad: 'Alta' | 'Media' | 'Baja';
  fechaIngreso: string;
}

export interface Mantenimiento {
  id: string;
  equipoId: string;
  equipo: string;
  tipo: 'Preventivo' | 'Correctivo';
  descripcion: string;
  fechaProgramada: string;
  fechaRealizada?: string;
  tecnico: string;
  estado: 'Pendiente' | 'En proceso' | 'Completado';
  costo?: number;
}

export interface Usuario {
  id: string;
  nombre: string;
  correo: string;
  rol: 'Administrador' | 'Técnico' | 'Consulta';
  departamento: string;
  activo: boolean;
}

export interface Actividad {
  id: string;
  tipo: 'equipo_nuevo' | 'equipo_modificado' | 'reparacion_creada' | 'equipo_entregado' | 'mantenimiento';
  descripcion: string;
  fecha: string;
  usuario: string;
}
