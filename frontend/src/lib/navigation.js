import {
  FilePlus2,
  Inbox,
  LayoutDashboard,
  ScanSearch,
  Table2,
  UsersRound,
} from "lucide-react";

export const ALL_ROLES = ["ACTIVOS", "ADMINISTRADOR_OFICINA", "MONITOREO", "ALMACEN"];

export const ROLE_LABELS = {
  ACTIVOS: "Activos",
  ADMINISTRADOR_OFICINA: "Administrador de oficina",
  MONITOREO: "Monitoreo",
  ALMACEN: "Almacén",
};

export const ROLE_DESCRIPTIONS = {
  ACTIVOS: "Confirmación de novedades, FR-GA-136 y notas débito.",
  ADMINISTRADOR_OFICINA:
    "Registro de novedades de la oficina y cargue de evidencias del punto de venta.",
  MONITOREO: "Validación IA, seguimiento y control de indicadores.",
  ALMACEN: "Recepción física de colillas y control documental.",
};

export const navigationItems = [
  {
    to: "/",
    label: "Panel general",
    shortLabel: "Panel general",
    description: "Resumen operativo y accesos según el rol.",
    icon: LayoutDashboard,
    roles: ALL_ROLES,
    group: "General",
    end: true,
  },
  {
    to: "/maestros",
    label: "Maestro de Asesoras y Tarifas",
    shortLabel: "Maestros y tarifas",
    description: "Administración de asesoras, oficinas y tarifas de papelería.",
    icon: UsersRound,
    roles: ["ACTIVOS", "MONITOREO"],
    group: "Operación",
  },
  {
    to: "/novedad-oficina",
    label: "Nueva Novedad de Oficina",
    shortLabel: "Nueva novedad",
    description: "Registro de colillas trocadas con series y soportes.",
    icon: FilePlus2,
    roles: ["ADMINISTRADOR_OFICINA"],
    group: "Operación",
  },
  {
    to: "/validacion-ia",
    label: "Validación IA",
    shortLabel: "Validación IA",
    description: "Revisión automática de series y evidencias.",
    icon: ScanSearch,
    roles: ["ADMINISTRADOR_OFICINA", "MONITOREO", "ACTIVOS"],
    group: "Operación",
  },
  {
    to: "/bandeja-activos",
    label: "Bandeja Activos (FR-GA-136)",
    shortLabel: "Bandeja activos",
    description: "Confirmación de novedades y generación del FR-GA-136.",
    icon: Inbox,
    roles: ["ACTIVOS", "MONITOREO", "ALMACEN"],
    group: "Control",
  },
  {
    to: "/matriz-control",
    label: "Matriz de Control",
    shortLabel: "Matriz de control",
    description: "Consolidado de novedades, cobros y estados por oficina.",
    icon: Table2,
    roles: ["ACTIVOS", "MONITOREO", "ALMACEN"],
    group: "Control",
  },
];

export function getNavigationForRole(rol) {
  return navigationItems.filter((item) => item.roles.includes(rol));
}

export function findNavigationItem(pathname) {
  return [...navigationItems]
    .sort((a, b) => b.to.length - a.to.length)
    .find((item) => (item.end ? pathname === item.to : pathname.startsWith(item.to)));
}
