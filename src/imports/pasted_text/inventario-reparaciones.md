# Sistema de Inventario y Reparaciones de Equipos de Cómputo

Diseña una aplicación SaaS moderna para gestión de inventario de equipos de cómputo y control de reparaciones.

## Objetivo

Crear una plataforma profesional, intuitiva, rápida y escalable que permita:

* Administrar inventario de equipos de cómputo.
* Registrar asignaciones de usuarios.
* Gestionar reparaciones y mantenimientos.
* Consultar historial de movimientos.
* Generar reportes.
* Operar desde computadora, tablet y teléfono utilizando la misma interfaz responsive.
* Mantener una sola base de código para todos los dispositivos.

---

# Arquitectura de Diseño

NO crear diseños separados para Web y Mobile.

Crear una única interfaz responsive basada en:

* Desktop: 1440px
* Laptop: 1280px
* Tablet: 768px
* Mobile: 390px

Todas las pantallas deben adaptarse automáticamente mediante Responsive Design.

---

# Landing Page

Diseñar una landing page moderna y profesional enfocada en uso interno o empresarial.

## Header

Elementos:

* Logo
* Inicio
* Características
* Contacto
* Botón "Iniciar Sesión"

Comportamiento:

* Sticky Header al hacer scroll.
* Cambio sutil de sombra al desplazarse.

---

## Hero Section

Título principal:

"Control total de tu inventario y reparaciones en una sola plataforma"

Subtítulo:

"Administra equipos, usuarios, mantenimientos y reparaciones desde cualquier dispositivo."

Botón principal:

"Ingresar al Sistema"

Agregar:

* Ilustración tecnológica moderna.
* Animación suave de entrada.
* Elementos visuales relacionados con inventario, equipos y tecnología.

---

## Beneficios

Diseñar tarjetas modernas con iconos.

Beneficios:

* Inventario centralizado
* Control de reparaciones
* Historial completo
* Escaneo QR
* Reportes automáticos
* Gestión multiusuario
* Control de mantenimientos
* Seguimiento de equipos en tiempo real

Animaciones:

* Hover
* Elevación de tarjetas
* Fade In al aparecer

---

## Estadísticas

Mostrar indicadores animados:

* Equipos registrados
* Reparaciones realizadas
* Usuarios activos
* Equipos en mantenimiento

Utilizar contadores animados.

---

## Vista Previa del Sistema

Agregar capturas simuladas del:

* Dashboard
* Inventario
* Reparaciones
* Reportes

Con efecto de carrusel o transición suave.

---

## Footer

Elementos:

* Contacto
* Correo de soporte
* Aviso de privacidad
* Redes sociales

Diseño limpio y profesional.

---

# Pantalla de Inicio de Sesión

Diseño SaaS moderno.

Campos:

* Correo electrónico
* Contraseña

Opciones:

* Recuperar contraseña

Botón principal:

"Iniciar Sesión"

Características:

* Diseño centrado.
* Ilustración lateral en escritorio.
* En móvil la ilustración se coloca arriba.
* Validaciones visuales claras.
* Mensajes de error amigables.

---

# Dashboard Principal

Mostrar indicadores principales:

* Total de equipos
* Equipos activos
* Equipos asignados
* Equipos en reparación
* Mantenimientos pendientes
* Costos acumulados

Agregar gráficas:

* Inventario por categoría
* Reparaciones mensuales
* Costos de mantenimiento
* Equipos por ubicación

Agregar sección:

Actividad reciente

Mostrar:

* Nuevos equipos
* Equipos modificados
* Reparaciones creadas
* Equipos entregados

---

# Módulo Inventario

Tabla moderna y responsive.

Columnas:

* Código interno
* Número de inventario
* Número de serie
* Marca
* Modelo
* Categoría
* Usuario asignado
* Ubicación
* Estado

Funciones:

* Buscar
* Filtrar
* Ordenar
* Exportar Excel
* Importar Excel
* Escanear QR
* Agregar equipo
* Editar equipo
* Eliminar equipo

---

# Alta de Equipo

Formulario completo:

* Número de inventario
* Serie
* Marca
* Modelo
* Categoría
* Usuario asignado
* Ubicación
* Fecha de compra
* Estado
* Fotografías
* Observaciones

Botón:

Guardar Equipo

---

# Detalle de Equipo

Mostrar:

Información General

* Inventario
* Serie
* Marca
* Modelo
* Estado
* Usuario asignado

Historial

* Movimientos
* Reparaciones
* Mantenimientos

Documentación

* Fotografías
* Facturas
* Archivos adjuntos

Agregar línea de tiempo visual.

---

# Sistema QR

Cada equipo debe contar con:

* Código QR único
* Vista previa del QR
* Descarga del QR
* Escaneo desde móvil

Al escanear:

Abrir directamente la ficha del equipo.

---

# Módulo Reparaciones

Vista Kanban moderna.

Columnas:

* Recibido
* Diagnóstico
* En reparación
* Esperando refacciones
* Finalizado
* Entregado

Cada tarjeta debe mostrar:

* Equipo
* Usuario
* Prioridad
* Técnico asignado
* Fecha de ingreso

Permitir:

* Drag and Drop
* Cambio de estado con animaciones

---

# Registro de Reparación

Campos:

* Equipo
* Problema reportado
* Diagnóstico
* Solución aplicada
* Refacciones utilizadas
* Costo
* Técnico asignado
* Estado
* Fotografías

---

# Módulo de Mantenimientos

Sección independiente.

Tipos:

* Preventivo
* Correctivo

Funciones:

* Programación
* Calendario
* Recordatorios
* Historial

---

# Reportes

Filtros dinámicos.

Reportes:

* Inventario general
* Equipos asignados
* Equipos en reparación
* Costos de mantenimiento
* Historial de reparaciones

Exportaciones:

* Excel
* PDF

---

# Configuración

Secciones:

Usuarios

* Alta
* Edición
* Eliminación

Roles

* Administrador
* Técnico
* Consulta

Catálogos

* Categorías
* Marcas
* Ubicaciones
* Estados

---

# Sistema de Diseño

## Colores

Color Principal:

Azul Corporativo
#2563EB

Color Secundario:

Azul Oscuro
#1E3A8A

Neutros:

Blanco
#FFFFFF

Gris Claro
#F8FAFC

Gris Medio
#CBD5E1

Gris Oscuro
#334155

Estados:

Verde
#22C55E

Amarillo
#EAB308

Rojo
#EF4444

Azul Información
#3B82F6

---

## Tipografía

Primaria:

Inter

Secundaria:

Poppins

Diseño limpio y profesional.

---

# Animaciones

Agregar microinteracciones modernas.

Botones:

* Hover
* Press
* Loading

Tarjetas:

* Elevación suave
* Escala ligera

Navegación:

* Slide In
* Fade In

Gráficas:

* Animación progresiva

Carga:

* Skeleton Loading

Duración:

200ms a 300ms

Curva:

Ease In Out

---

# Componentes Reutilizables

Crear Design System completo.

Componentes:

* Buttons
* Inputs
* Selects
* Tables
* Cards
* Modals
* Toasts
* Tooltips
* Dropdowns
* Sidebars
* Navbar
* Badges
* Charts
* QR Components

Todos con variantes y estados.

---

# Organización del Proyecto

Diseñar pensando en Next.js + Tailwind CSS + Supabase.

📁 src

📁 app

* layout
* page
* login
* dashboard
* inventario
* reparaciones
* mantenimientos
* reportes
* configuracion

📁 components

📁 components/ui

* button
* input
* modal
* table
* card
* badge
* toast
* tooltip

📁 components/layout

* navbar
* sidebar
* footer
* header

📁 components/dashboard

📁 components/inventario

📁 components/reparaciones

📁 components/mantenimientos

📁 components/reportes

📁 components/qr

📁 lib

* supabase
* auth
* utils

📁 services

* equipos
* reparaciones
* mantenimientos
* usuarios

📁 hooks

📁 types

📁 styles

📁 public

* images
* icons
* logos

---

# Resultado Esperado

Crear una aplicación SaaS premium, moderna, profesional, intuitiva y altamente escalable para gestión de inventario y reparaciones de equipos de cómputo.

El diseño debe transmitir confianza, orden y eficiencia operativa.

Debe ser completamente responsive, accesible y preparado para convertirse directamente en una aplicación desarrollada con Next.js, Tailwind CSS y Supabase utilizando una sola base de código para escritorio, tablet y móvil.
