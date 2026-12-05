import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, RoleGuard } from "./components/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import MaestroPage from "./pages/MaestroPage";
import NuevaNovedadOficina from "./pages/NuevaNovedadOficina";
import ValidacionIA from "./pages/ValidacionIA";
import BandejaActivos from "./pages/BandejaActivos";
import MatrizControl from "./pages/MatrizControl";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route
          path="maestros"
          element={
            <RoleGuard roles={["ACTIVOS", "MONITOREO"]}>
              <MaestroPage />
            </RoleGuard>
          }
        />
        <Route
          path="novedad-oficina"
          element={
            <RoleGuard roles={["ADMINISTRADOR_OFICINA"]}>
              <NuevaNovedadOficina />
            </RoleGuard>
          }
        />
        <Route
          path="validacion-ia"
          element={
            <RoleGuard roles={["ADMINISTRADOR_OFICINA", "MONITOREO", "ACTIVOS"]}>
              <ValidacionIA />
            </RoleGuard>
          }
        />
        <Route
          path="bandeja-activos"
          element={
            <RoleGuard roles={["ACTIVOS", "MONITOREO", "ALMACEN"]}>
              <BandejaActivos />
            </RoleGuard>
          }
        />
        <Route
          path="matriz-control"
          element={
            <RoleGuard roles={["ACTIVOS", "MONITOREO", "ALMACEN"]}>
              <MatrizControl />
            </RoleGuard>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
