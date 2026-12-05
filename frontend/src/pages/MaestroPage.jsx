import { UsersRound } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

export default function MaestroPage() {
  return (
    <PlaceholderPage
      title="Maestro de Asesoras y Tarifas"
      description="Administración centralizada de asesoras por oficina y de las tarifas aplicables según la categoría de vinculación y el tipo de rollo."
      icon={UsersRound}
      roles={["ACTIVOS", "MONITOREO"]}
      endpoint="/api/maestros/asesoras · /api/maestros/tarifas"
      path="/maestros"
      features={[
        "Crear, editar e inactivar asesoras con su oficina y categoría de vinculación.",
        "Consultar y filtrar el maestro por oficina, cédula o estado.",
        "Administrar tarifas por categoría (NÓMINA, INDEPENDIENTE) y tipo de rollo (LW térmico, BWQ bond).",
        "Controlar la vigencia de tarifas antes de calcular el valor de una novedad.",
      ]}
    />
  );
}
