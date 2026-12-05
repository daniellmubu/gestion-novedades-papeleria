import { Inbox } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

export default function BandejaActivos() {
  return (
    <PlaceholderPage
      title="Bandeja Activos (FR-GA-136)"
      description="Cola de trabajo del área de Activos para confirmar novedades, generar el formato FR-GA-136 y gestionar la nota débito."
      icon={Inbox}
      roles={["ACTIVOS", "MONITOREO", "ALMACEN"]}
      endpoint="/api/activos/bandeja"
      path="/bandeja-activos"
      features={[
        "Priorizar novedades pendientes de confirmación por oficina y fecha.",
        "Generar el FR-GA-136 en PDF y PNG con los datos consolidados de la novedad.",
        "Asignar el consecutivo GA definitivo cuando la novedad aplique para cobro.",
        "Registrar número de nota débito y cerrar el proceso con trazabilidad completa.",
      ]}
    />
  );
}
