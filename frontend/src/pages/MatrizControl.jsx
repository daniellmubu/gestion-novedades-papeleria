import { Table2 } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

export default function MatrizControl() {
  return (
    <PlaceholderPage
      title="Matriz de Control"
      description="Consolidado gerencial de novedades trocadas, valores de cobro, estados del proceso y cumplimiento por oficina y asesora."
      icon={Table2}
      roles={["ACTIVOS", "MONITOREO", "ALMACEN"]}
      endpoint="/api/reportes/matriz-control"
      path="/matriz-control"
      features={[
        "Filtrar por rango de fechas, oficina, asesora, plataforma y estado del proceso.",
        "Visualizar valores de cobro, colillas pendientes y notas débito generadas.",
        "Identificar casos con discrepancia de IA o pendientes de confirmación.",
        "Exportar la matriz de control para seguimiento gerencial y auditoría.",
      ]}
    />
  );
}
