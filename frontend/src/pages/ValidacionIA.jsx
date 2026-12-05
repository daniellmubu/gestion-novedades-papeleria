import { ScanSearch } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

export default function ValidacionIA() {
  return (
    <PlaceholderPage
      title="Validación IA"
      description="Revisión automatizada de las series y evidencias cargadas por la oficina, con semaforización de resultados y espacio para observaciones."
      icon={ScanSearch}
      roles={["ADMINISTRADOR_OFICINA", "MONITOREO", "ACTIVOS"]}
      endpoint="/api/validacion-ia"
      path="/validacion-ia"
      features={[
        "Comparar la serie inicial y final reportada contra la evidencia fotográfica.",
        "Clasificar cada novedad como COINCIDE, DISCREPANCIA o ERROR_LECTURA.",
        "Registrar observaciones de IA y advertir casos que requieren revisión humana.",
        "Consultar el detalle de la validación y el estado del proceso asociado.",
      ]}
    />
  );
}
