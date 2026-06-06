import type { Equipo, Reparacion, Mantenimiento, Usuario, Actividad } from './types';

export const equiposMock: Equipo[] = [
  { id: '1', codigo: 'EQ-001', numeroInventario: 'INV-2024-001', numeroSerie: 'DELL5520-ABC01', marca: 'Dell', modelo: 'Latitude 5520', categoria: 'Laptop', usuarioAsignado: 'Juan García', ubicacion: 'Oficina Central', estado: 'Activo', fechaCompra: '2024-01-15', observaciones: 'Equipo en buen estado' },
  { id: '2', codigo: 'EQ-002', numeroInventario: 'INV-2024-002', numeroSerie: 'HP840G9-DEF02', marca: 'HP', modelo: 'EliteBook 840 G9', categoria: 'Laptop', usuarioAsignado: 'María López', ubicacion: 'Recursos Humanos', estado: 'Activo', fechaCompra: '2024-02-10' },
  { id: '3', codigo: 'EQ-003', numeroInventario: 'INV-2024-003', numeroSerie: 'LEN-T14-GHI03', marca: 'Lenovo', modelo: 'ThinkPad T14', categoria: 'Laptop', usuarioAsignado: 'Carlos Mendoza', ubicacion: 'Contabilidad', estado: 'En reparación', fechaCompra: '2023-11-20' },
  { id: '4', codigo: 'EQ-004', numeroInventario: 'INV-2024-004', numeroSerie: 'DELL-OPT-JKL04', marca: 'Dell', modelo: 'OptiPlex 7090', categoria: 'Desktop', usuarioAsignado: 'Ana Martínez', ubicacion: 'Gerencia', estado: 'Activo', fechaCompra: '2023-08-05' },
  { id: '5', codigo: 'EQ-005', numeroInventario: 'INV-2024-005', numeroSerie: 'HP-Z2-MNO05', marca: 'HP', modelo: 'Z2 Tower G9', categoria: 'Workstation', usuarioAsignado: 'Roberto Sánchez', ubicacion: 'Diseño', estado: 'Activo', fechaCompra: '2024-03-01' },
  { id: '6', codigo: 'EQ-006', numeroInventario: 'INV-2023-006', numeroSerie: 'APP-M1-PQR06', marca: 'Apple', modelo: 'MacBook Pro M1', categoria: 'Laptop', usuarioAsignado: 'Laura Torres', ubicacion: 'Dirección', estado: 'Activo', fechaCompra: '2023-06-15' },
  { id: '7', codigo: 'EQ-007', numeroInventario: 'INV-2023-007', numeroSerie: 'DELL-P2422-STU07', marca: 'Dell', modelo: 'P2422H Monitor', categoria: 'Monitor', usuarioAsignado: 'Sin asignar', ubicacion: 'Almacén', estado: 'Inactivo', fechaCompra: '2023-04-20' },
  { id: '8', codigo: 'EQ-008', numeroInventario: 'INV-2024-008', numeroSerie: 'HP-ENT-VWX08', marca: 'HP', modelo: 'Enterprise 360 G2', categoria: 'Servidor', usuarioAsignado: 'Sin asignar', ubicacion: 'Data Center', estado: 'En mantenimiento', fechaCompra: '2022-12-01' },
  { id: '9', codigo: 'EQ-009', numeroInventario: 'INV-2024-009', numeroSerie: 'LEN-V15-YZA09', marca: 'Lenovo', modelo: 'V15 Gen 3', categoria: 'Laptop', usuarioAsignado: 'Pedro Ramírez', ubicacion: 'Ventas', estado: 'Activo', fechaCompra: '2024-01-28' },
  { id: '10', codigo: 'EQ-010', numeroInventario: 'INV-2024-010', numeroSerie: 'ASUS-Z-BCD10', marca: 'ASUS', modelo: 'ZenBook 14', categoria: 'Laptop', usuarioAsignado: 'Sofia Herrera', ubicacion: 'Marketing', estado: 'Activo', fechaCompra: '2024-04-12' },
  { id: '11', codigo: 'EQ-011', numeroInventario: 'INV-2023-011', numeroSerie: 'HP-LJ-EFG11', marca: 'HP', modelo: 'LaserJet Pro M404n', categoria: 'Impresora', usuarioAsignado: 'Sin asignar', ubicacion: 'Oficina Central', estado: 'Activo', fechaCompra: '2023-09-10' },
  { id: '12', codigo: 'EQ-012', numeroInventario: 'INV-2022-012', numeroSerie: 'CISCO-S-HIJ12', marca: 'Cisco', modelo: 'Switch 2960X', categoria: 'Red', usuarioAsignado: 'Sin asignar', ubicacion: 'Data Center', estado: 'Activo', fechaCompra: '2022-03-25' },
];

export const reparacionesMock: Reparacion[] = [
  { id: 'R001', equipoId: '3', equipo: 'Lenovo ThinkPad T14', usuario: 'Carlos Mendoza', problemaReportado: 'Pantalla parpadea y se apaga sola', diagnostico: 'Falla en conector de pantalla', tecnicoAsignado: 'Miguel Ángel Ruiz', estado: 'En reparación', prioridad: 'Alta', fechaIngreso: '2024-05-28' },
  { id: 'R002', equipoId: '2', equipo: 'HP EliteBook 840 G9', usuario: 'María López', problemaReportado: 'Teclado no responde en algunas teclas', diagnostico: 'Daño por líquido en teclado', tecnicoAsignado: 'Miguel Ángel Ruiz', estado: 'Esperando refacciones', prioridad: 'Media', fechaIngreso: '2024-05-30', refacciones: 'Teclado HP 840 G9', costo: 850 },
  { id: 'R003', equipoId: '1', equipo: 'Dell Latitude 5520', usuario: 'Juan García', problemaReportado: 'No enciende', diagnostico: 'En proceso de diagnóstico', tecnicoAsignado: 'Sara Jiménez', estado: 'Diagnóstico', prioridad: 'Alta', fechaIngreso: '2024-06-01' },
  { id: 'R004', equipoId: '9', equipo: 'Lenovo V15 Gen 3', usuario: 'Pedro Ramírez', problemaReportado: 'Batería no carga', tecnicoAsignado: 'Miguel Ángel Ruiz', estado: 'Recibido', prioridad: 'Baja', fechaIngreso: '2024-06-03' },
  { id: 'R005', equipoId: '4', equipo: 'Dell OptiPlex 7090', usuario: 'Ana Martínez', problemaReportado: 'Lento y con errores frecuentes', diagnostico: 'Disco duro dañado', solucionAplicada: 'Reemplazo de HDD por SSD', tecnicoAsignado: 'Sara Jiménez', estado: 'Finalizado', prioridad: 'Media', fechaIngreso: '2024-05-20', costo: 1200 },
  { id: 'R006', equipoId: '6', equipo: 'Apple MacBook Pro M1', usuario: 'Laura Torres', problemaReportado: 'Puerto USB no funciona', diagnostico: 'Placa base dañada', solucionAplicada: 'Reparación de placa', tecnicoAsignado: 'Sara Jiménez', estado: 'Entregado', prioridad: 'Media', fechaIngreso: '2024-05-10', costo: 3500 },
];

export const mantenimientosMock: Mantenimiento[] = [
  { id: 'M001', equipoId: '8', equipo: 'HP Enterprise 360 G2', tipo: 'Preventivo', descripcion: 'Limpieza y revisión de componentes internos', fechaProgramada: '2024-06-05', tecnico: 'Miguel Ángel Ruiz', estado: 'En proceso', costo: 500 },
  { id: 'M002', equipoId: '1', equipo: 'Dell Latitude 5520', tipo: 'Preventivo', descripcion: 'Actualización de sistema operativo y drivers', fechaProgramada: '2024-06-10', tecnico: 'Sara Jiménez', estado: 'Pendiente' },
  { id: 'M003', equipoId: '12', equipo: 'Cisco Switch 2960X', tipo: 'Correctivo', descripcion: 'Revisión de puertos con falla', fechaProgramada: '2024-06-08', fechaRealizada: '2024-06-08', tecnico: 'Miguel Ángel Ruiz', estado: 'Completado', costo: 350 },
  { id: 'M004', equipoId: '5', equipo: 'HP Z2 Tower G9', tipo: 'Preventivo', descripcion: 'Limpieza profunda y cambio de pasta térmica', fechaProgramada: '2024-06-15', tecnico: 'Sara Jiménez', estado: 'Pendiente' },
  { id: 'M005', equipoId: '11', equipo: 'HP LaserJet Pro M404n', tipo: 'Correctivo', descripcion: 'Revisión de rodillo de papel y fusor', fechaProgramada: '2024-05-25', fechaRealizada: '2024-05-26', tecnico: 'Miguel Ángel Ruiz', estado: 'Completado', costo: 680 },
];

export const usuariosMock: Usuario[] = [
  { id: 'U001', nombre: 'Admin Sistema', correo: 'admin@empresa.com', rol: 'Administrador', departamento: 'TI', activo: true },
  { id: 'U002', nombre: 'Miguel Ángel Ruiz', correo: 'miguel.ruiz@empresa.com', rol: 'Técnico', departamento: 'Soporte Técnico', activo: true },
  { id: 'U003', nombre: 'Sara Jiménez', correo: 'sara.jimenez@empresa.com', rol: 'Técnico', departamento: 'Soporte Técnico', activo: true },
  { id: 'U004', nombre: 'Juan García', correo: 'juan.garcia@empresa.com', rol: 'Consulta', departamento: 'Ventas', activo: true },
  { id: 'U005', nombre: 'María López', correo: 'maria.lopez@empresa.com', rol: 'Consulta', departamento: 'Recursos Humanos', activo: false },
];

export const actividadMock: Actividad[] = [
  { id: 'A001', tipo: 'equipo_nuevo', descripcion: 'Equipo ASUS ZenBook 14 registrado en inventario', fecha: '2024-06-03 09:15', usuario: 'Admin Sistema' },
  { id: 'A002', tipo: 'reparacion_creada', descripcion: 'Reparación R004 creada para Lenovo V15 Gen 3', fecha: '2024-06-03 10:30', usuario: 'Miguel Ángel Ruiz' },
  { id: 'A003', tipo: 'equipo_entregado', descripcion: 'MacBook Pro M1 entregado a Laura Torres', fecha: '2024-06-02 16:45', usuario: 'Sara Jiménez' },
  { id: 'A004', tipo: 'equipo_modificado', descripcion: 'Estado de HP Enterprise actualizado a En mantenimiento', fecha: '2024-06-02 11:00', usuario: 'Admin Sistema' },
  { id: 'A005', tipo: 'mantenimiento', descripcion: 'Mantenimiento preventivo completado: Cisco Switch 2960X', fecha: '2024-06-01 14:20', usuario: 'Miguel Ángel Ruiz' },
  { id: 'A006', tipo: 'reparacion_creada', descripcion: 'Reparación R003 creada para Dell Latitude 5520', fecha: '2024-06-01 08:50', usuario: 'Sara Jiménez' },
];

export const repMensualData = [
  { mes: 'Ene', reparaciones: 4, costo: 8500 },
  { mes: 'Feb', reparaciones: 7, costo: 15200 },
  { mes: 'Mar', reparaciones: 5, costo: 9800 },
  { mes: 'Abr', reparaciones: 8, costo: 18400 },
  { mes: 'May', reparaciones: 6, costo: 12100 },
  { mes: 'Jun', reparaciones: 3, costo: 5500 },
];

export const inventarioCategorias = [
  { name: 'Laptop', value: 6, color: '#2563EB' },
  { name: 'Desktop', value: 2, color: '#1E3A8A' },
  { name: 'Servidor', value: 1, color: '#7C3AED' },
  { name: 'Monitor', value: 1, color: '#059669' },
  { name: 'Impresora', value: 1, color: '#D97706' },
  { name: 'Red', value: 1, color: '#DC2626' },
];

export const equiposPorUbicacion = [
  { ubicacion: 'Oficina Central', equipos: 3 },
  { ubicacion: 'Recursos Humanos', equipos: 2 },
  { ubicacion: 'Data Center', equipos: 2 },
  { ubicacion: 'Gerencia', equipos: 1 },
  { ubicacion: 'Diseño', equipos: 1 },
  { ubicacion: 'Ventas', equipos: 1 },
  { ubicacion: 'Marketing', equipos: 1 },
  { ubicacion: 'Almacén', equipos: 1 },
];
