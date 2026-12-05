import { FilePlus2 } from "lucide-react";
import PlaceholderPage from "../components/PlaceholderPage";

export default function NuevaNovedadOficina() {
  return (
    <PlaceholderPage
      title="Nueva Novedad de Oficina"
      description="Registro de una colilla trocada desde la oficina, con series, evidencias y cálculo automático del valor a cobrar."
      icon={FilePlus2}
      roles={["ADMINISTRADOR_OFICINA"]}
      endpoint="/api/oficina/novedades"
      path="/novedad-oficina"
      features={[
        "Seleccionar asesora de la oficina y plataforma afectada (JADE o INVICTUS).",
        "Capturar serie inicial, serie final, cantidad de colillas y tipo de rollo.",
        "Adjuntar foto del informe libre y validar el formato FR-GA-69 diligenciado.",
        "Calcular el valor total según tarifa y determinar si aplica consecutivo GA y cobro.",
      ]}
    />
  );
}
