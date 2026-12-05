import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ScanLine,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../lib/api";
import { ROLE_LABELS } from "../lib/navigation";

const DEMO_ACCOUNTS = [
  { username: "activos", rol: "ACTIVOS" },
  { username: "oficina", rol: "ADMINISTRADOR_OFICINA" },
  { username: "monitoreo", rol: "MONITOREO" },
  { username: "almacen", rol: "ALMACEN" },
];

const BENEFITS = [
  "Registro de series y colillas desde cada punto de venta.",
  "Validación automática con IA y confirmación del área de Activos.",
  "Generación de FR-GA-136, notas débito y matriz de control.",
];

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const destination = location.state?.from?.pathname || "/";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(form.username.trim(), form.password);
      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  const useDemoAccount = (username) => {
    setForm({ username, password: "Colillas123*" });
    setError("");
  };

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-navy-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-navy-grid" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-10 top-1/3 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
            <ScanLine className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">Colillas Trocadas</p>
            <p className="text-xs text-navy-200">Control documental y financiero</p>
          </div>
        </div>

        <div className="relative max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-navy-300">
            Plataforma empresarial
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight">
            Trazabilidad completa de cada colilla trocada.
          </h2>
          <p className="mt-5 text-sm leading-6 text-navy-100">
            Un solo flujo para registrar, validar y cobrar las novedades de
            papelería en los puntos de venta, con control por oficina y trazabilidad
            documental.
          </p>

          <ul className="mt-8 space-y-3.5">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-navy-50">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-navy-200">
          <ShieldCheck className="h-4 w-4" />
          <span>Acceso restringido · Uso autorizado únicamente</span>
        </div>
      </aside>

      <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white">
              <ScanLine className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">Colillas Trocadas</p>
              <p className="text-xs text-slate-500">Control documental y financiero</p>
            </div>
          </div>

          <div className="mb-7">
            <span className="badge border-navy-100 bg-navy-50 text-navy-700">
              Portal interno
            </span>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
              Iniciar sesión
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Ingrese con las credenciales asignadas a su rol operativo.
            </p>
          </div>

          <form className="card p-6 sm:p-7" onSubmit={handleSubmit} noValidate>
            {error && (
              <div
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-700"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="mb-4">
              <label className="input-label" htmlFor="username">
                Usuario
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  className="input-field"
                  placeholder="Ej. oficina"
                  autoComplete="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="input-label" htmlFor="password">
                Contraseña
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="input-field pr-11"
                  placeholder="Ingrese su contraseña"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 transition hover:text-slate-600"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Ingresando...
                </>
              ) : (
                <>
                  Ingresar al sistema
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Accesos de prueba
              </p>
              <code className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600">
                Colillas123*
              </code>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.username}
                  type="button"
                  onClick={() => useDemoAccount(account.username)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-navy-300 hover:bg-navy-50/60"
                >
                  <span className="block text-xs font-semibold text-slate-800">
                    {account.username}
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    {ROLE_LABELS[account.rol]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Fase 1 · Autenticación JWT y control de acceso por roles
          </p>
        </div>
      </main>
    </div>
  );
}
