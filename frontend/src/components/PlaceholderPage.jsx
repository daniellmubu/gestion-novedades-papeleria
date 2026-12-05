import { CheckCircle2, Clock3, Code2, Sparkles } from "lucide-react";
import { ROLE_LABELS } from "../lib/navigation";

export default function PlaceholderPage({
  title,
  description,
  icon: Icon,
  features,
  roles,
  endpoint,
  path,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-700 ring-1 ring-navy-100">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge border-navy-100 bg-navy-50 text-navy-700">
                Fase 1 · Estructura
              </span>
              <span className="badge border-amber-200 bg-amber-50 text-amber-700">
                <Clock3 className="h-3.5 w-3.5" />
                En construcción
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-navy-700" />
            <h3 className="text-sm font-semibold text-slate-900">Alcance previsto</h3>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-xs leading-5 text-slate-600">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3">
            <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <p className="text-xs leading-5 text-slate-500">
              Pantalla placeholder de la estructura base. La lógica de negocio, consultas y
              acciones se habilitarán en la siguiente fase del proyecto.
            </p>
          </div>
        </section>

        <aside className="card h-fit p-6">
          <h3 className="text-sm font-semibold text-slate-900">Ficha del módulo</h3>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Estado
              </dt>
              <dd className="mt-1">
                <span className="badge border-amber-200 bg-amber-50 text-amber-700">
                  Placeholder
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Ruta
              </dt>
              <dd className="mt-1">
                <code className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">
                  {path}
                </code>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                API prevista
              </dt>
              <dd className="mt-1">
                <code className="break-all rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">
                  {endpoint}
                </code>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Roles con acceso
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                  >
                    {ROLE_LABELS[role] ?? role}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
