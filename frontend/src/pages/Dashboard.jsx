import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Building2,
  FileText,
  Inbox,
  ReceiptText,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  getNavigationForRole,
  ROLE_DESCRIPTIONS,
  ROLE_LABELS,
} from "../lib/navigation";

const METRICS = [
  {
    label: "Novedades registradas",
    icon: FileText,
    accent: "bg-navy-50 text-navy-700 ring-navy-100",
  },
  {
    label: "Pendientes de validación IA",
    icon: ScanSearch,
    accent: "bg-sky-50 text-sky-700 ring-sky-100",
  },
  {
    label: "Pendientes de activos",
    icon: Inbox,
    accent: "bg-amber-50 text-amber-700 ring-amber-100",
  },
  {
    label: "Notas débito generadas",
    icon: ReceiptText,
    accent: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const modules = getNavigationForRole(user.rol).filter((item) => item.to !== "/");
  const firstName = user.nombreCompleto.split(" ")[0];
  const today = new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(new Date());

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-navy-700 p-6 text-white shadow-card sm:p-8">
        <div className="absolute inset-0 bg-navy-grid" />
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10" />
        <ScanSearch className="absolute -bottom-10 right-6 hidden h-48 w-48 text-white/5 sm:block" />

        <div className="relative max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-navy-200">
            Panel general
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Bienvenido, {firstName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-navy-100">
            {ROLE_DESCRIPTIONS[user.rol]}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="badge border-white/15 bg-white/10 text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              JWT activo
            </span>
            <span className="badge border-white/15 bg-white/10 text-white">
              <UserRound className="h-3.5 w-3.5" />
              {ROLE_LABELS[user.rol] ?? user.rol}
            </span>
            <span className="badge border-white/15 bg-white/10 text-white">
              <Building2 className="h-3.5 w-3.5" />
              {user.oficinaNombre ?? "Sin oficina asignada"}
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${metric.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  Fase 2
                </span>
              </div>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">—</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{metric.label}</p>
            </div>
          );
        })}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Módulos habilitados para tu rol
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Accesos definidos por el control de roles del backend.
              </p>
            </div>
            <span className="hidden text-xs text-slate-400 sm:block">
              {modules.length} módulos
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <Link
                  key={module.to}
                  to={module.to}
                  className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-navy-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-navy-700" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-slate-900">{module.label}</h4>
                  <p className="mt-1 flex-1 text-xs leading-5 text-slate-500">
                    {module.description}
                  </p>
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                    Estructura base
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="card h-fit p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-navy-700" />
            <h3 className="text-sm font-semibold text-slate-900">Contexto de la sesión</h3>
          </div>
          <dl className="mt-5 divide-y divide-slate-100 text-sm">
            <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
              <dt className="text-slate-500">Usuario</dt>
              <dd className="font-medium text-slate-900">{user.username}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500">Rol</dt>
              <dd>
                <span className="badge border-navy-100 bg-navy-50 text-navy-700">
                  {ROLE_LABELS[user.rol] ?? user.rol}
                </span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500">Oficina</dt>
              <dd className="text-right font-medium text-slate-900">
                {user.oficinaNombre ?? "Todas las oficinas"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500">Autenticación</dt>
              <dd className="font-medium text-slate-900">Bearer JWT</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500">Fecha</dt>
              <dd className="text-right text-xs font-medium text-slate-700">{today}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-5 py-4">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
        <p className="text-xs leading-5 text-slate-500">
          Esta entrega incluye autenticación JWT, control de acceso por roles y el modelo de
          datos completo. Los módulos operativos muestran su alcance y se implementarán en las
          siguientes fases.
        </p>
      </div>
    </div>
  );
}
