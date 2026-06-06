import { createBrowserRouter } from "react-router";
import { Login } from "./components/auth/Login";
import { Landing } from "../pages/Landing";
import { AppLayout } from "./components/layout/AppLayout";
import { Dashboard } from "./components/dashboard/Dashboard";
import { Inventario } from "./components/inventario/Inventario";
import { Reparaciones } from "./components/reparaciones/Reparaciones";
import { Mantenimientos } from "./components/mantenimientos/Mantenimientos";
import { Reportes } from "./components/reportes/Reportes";
import { Configuracion } from "./components/configuracion/Configuracion";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/app",
    Component: AppLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "inventario", Component: Inventario },
      { path: "reparaciones", Component: Reparaciones },
      { path: "mantenimientos", Component: Mantenimientos },
      { path: "reportes", Component: Reportes },
      { path: "configuracion", Component: Configuracion },
    ],
  },
]);
