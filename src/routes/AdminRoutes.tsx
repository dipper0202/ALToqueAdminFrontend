import { Route } from "react-router-dom";
import { ROUTES } from "../routes/routes";
import Dashboard from "../features/dashboard/pages/Dashboard";
import Reportes from "../features/reportes/pages/Reportes";
import Mapa from "../features/mapa/pages/Mapa";
import Evidencias from "../features/evidencias/pages/Evidencias";
import Categorias from "../features/categorias/pages/Categorias";
import Configuracion from "../features/configuracion/pages/Configuracion";

export const AdminRoutes = (
  <>
    <Route
      path={ROUTES.DASHBOARD}
      element={<Dashboard />}
    />

    <Route
      path={ROUTES.REPORTES}
      element={<Reportes />}
    />

    <Route
      path={ROUTES.MAPA}
      element={<Mapa />}
    />

    <Route
      path={ROUTES.EVIDENCIAS}
      element={<Evidencias />}
    />

    <Route
      path={ROUTES.CATEGORIAS}
      element={<Categorias />}
    />

    <Route
      path={ROUTES.CONFIGURACION}
      element={<Configuracion />}
    />
    
  </>
);