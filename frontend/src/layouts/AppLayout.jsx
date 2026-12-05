import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  LogOut,
  Menu,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  findNavigationItem,
  getNavigationForRole,
  ROLE_LABELS,
} from "../lib/navigation";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const GROUP_ORDER = ["General", "Operación", "Control"];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleItems = useMemo(
    () => getNavigationForRole(user?.rol),
    [user?.rol]
  );

  const groups = useMemo(
    () =>
      GROUP_ORDER.map((name) => ({
        name,
        items: visibleItems.filter((item) => item.group === name),
      })).filter((group) => group.items.length > 0),
    [visibleItems]
  );

  const currentItem = findNavigationItem(location.pathname);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-surface">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy-700 text-white shadow-sidebar transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-5 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <ScanLine className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[15px] font-semibold tracking-tight">Colillas Trocadas</p>
              <p className="text-[11px] text-navy-200">Control documental y financiero</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg p-1.5 text-navy-200 transition hover:bg-white/10 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar barra lateral"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2">
            <span className="text-[11px] font-medium text-navy-100">Fase 1 · Base funcional</span>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
              Activa
            </span>
          </div>
        </div>

        <nav className="mt-7 flex-1 overflow-y-auto px-3 pb-4">
          {groups.map((group) => (
            <div key={group.name} className="mb-6">
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                {group.name}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end ?? false}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                          isActive
                            ? "bg-white/10 text-white ring-1 ring-white/10"
                            : "text-navy-100/75 hover:bg-white/[0.06] hover:text-white"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-[18px] w-[18px] shrink-0 ${
                              isActive ? "text-white" : "text-navy-200 group-hover:text-white"
                            }`}
                          />
                          <span className="min-w-0 flex-1 leading-4">{item.shortLabel}</span>
                          {isActive && <ChevronRight className="h-4 w-4 text-white/60" />}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white ring-1 ring-white/15">
                {getInitials(user.nombreCompleto)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{user.nombreCompleto}</p>
                <p className="truncate text-[11px] text-navy-200">
                  {ROLE_LABELS[user.rol] ?? user.rol}
                  {user.oficinaCodigo ? ` · ${user.oficinaCodigo}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg p-2 text-navy-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                <span>Colillas trocadas</span>
                <ChevronRight className="h-3 w-3" />
                <span className="truncate">{currentItem?.group ?? "General"}</span>
              </div>
              <h1 className="truncate text-[15px] font-semibold text-slate-900">
                {currentItem?.label ?? "Panel general"}
              </h1>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <span className="badge border-emerald-200 bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Sesión activa
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-50 text-[10px] font-semibold text-navy-700">
                {getInitials(user.nombreCompleto)}
              </div>
              <div className="hidden min-w-0 md:block">
                <p className="max-w-[150px] truncate text-xs font-medium text-slate-800">
                  {user.nombreCompleto}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
