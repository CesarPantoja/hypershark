import { Link, useNavigate } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronsUpDown,
  Home,
  Map,
  Menu,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

import { Wordmark } from "./Wordmark";

const NAV = [
  { to: "/dashboard", en: "Home", es: "Inicio", icon: Home },
  { to: "/journey", en: "The Shark Journey", es: "The Shark Journey", icon: Map },
  { to: "/business", en: "My Business", es: "Mi negocio", icon: Briefcase },
  { to: "/mentor", en: "AI Mentor", es: "Mentora IA", icon: MessagesSquare },
  { to: "/achievements", en: "Achievements", es: "Logros", icon: Award },
  { to: "/library", en: "Resource Library", es: "Biblioteca", icon: BookOpen },
  { to: "/settings", en: "Settings", es: "Ajustes", icon: Settings },
] as const;

export function NewProjectDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { addProject, tr } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [idea, setIdea] = useState("");
  const valid = name.trim().length > 0 && idea.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            addProject(name.trim().slice(0, 60), idea.trim().slice(0, 500));
            setName("");
            setIdea("");
            onOpenChange(false);
            void navigate({ to: "/mentor" });
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{tr("Start a new business idea", "Empieza una nueva idea")}</DialogTitle>
            <DialogDescription>
              {tr(
                "A working name and one honest sentence are enough. HyperShark will help you shape the rest.",
                "Un nombre provisional y una frase honesta bastan. HyperShark te ayuda con el resto.",
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="np-name">{tr("Working name", "Nombre provisional")}</Label>
              <Input id="np-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="np-idea">{tr("Your idea, in a sentence", "Tu idea, en una frase")}</Label>
              <Textarea id="np-idea" value={idea} maxLength={500} onChange={(e) => setIdea(e.target.value)} className="min-h-24" />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              {tr("Cancel", "Cancelar")}
            </Button>
            <Button type="submit" variant="gold" disabled={!valid}>
              {tr("Begin with HyperShark", "Empezar con HyperShark")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SidebarBody({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const { state, project, selectProject, setLang, tr } = useStore();
  const [newOpen, setNewOpen] = useState(false);
  const initials = state.founderName
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2);

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className={cn("flex h-16 items-center px-5", collapsed && "justify-center px-0")}>
        <Link to="/" onClick={onNavigate} className="rounded-md" aria-label={tr("HyperShark welcome screen", "Pantalla de bienvenida de HyperShark")}>
          <Wordmark compact={collapsed} />
        </Link>
      </div>

      <div className={cn("px-3", collapsed && "px-2")}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={tr("Switch project", "Cambiar de proyecto")}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border border-sidebar-border bg-emerald px-3 py-2.5 text-left transition-colors hover:border-gold/60",
                collapsed && "justify-center px-0",
              )}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gold font-display text-sm text-emerald-deep">
                {project.name.charAt(0).toUpperCase()}
              </span>
              {!collapsed && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-[9px] text-champagne/80">{tr("Project", "Proyecto")}</span>
                    <span className="block truncate text-sm font-semibold text-soft-white">{project.name}</span>
                  </span>
                  <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-champagne/70" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-60">
            <DropdownMenuLabel>{tr("Your business ideas", "Tus ideas de negocio")}</DropdownMenuLabel>
            {state.projects.map((p) => (
              <DropdownMenuItem key={p.id} onSelect={() => selectProject(p.id)}>
                <span className="min-w-0 flex-1 truncate">
                  {p.name}
                  {p.isDemo && <span className="ml-2 text-xs text-muted-foreground">{tr("Demo", "Demo")}</span>}
                </span>
                {p.id === project.id && <Check aria-hidden className="size-4 text-gold-deep" />}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => setNewOpen(true)}>
              <Plus aria-hidden className="size-4" />
              {tr("New project", "Nuevo proyecto")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav aria-label={tr("Main", "Principal")} className={cn("mt-5 flex-1 space-y-1 overflow-y-auto px-3", collapsed && "px-2")}>
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            title={collapsed ? tr(item.en, item.es) : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-champagne transition-colors hover:bg-emerald hover:text-soft-white",
              collapsed && "justify-center px-0",
            )}
            activeProps={{ className: "bg-emerald !text-soft-white shadow-[inset_2px_0_0_var(--gold)]" }}
          >
            <item.icon aria-hidden className="size-[18px] shrink-0 text-gold" />
            {collapsed ? <span className="sr-only">{tr(item.en, item.es)}</span> : <span>{tr(item.en, item.es)}</span>}
          </Link>
        ))}

        <div className={cn("pt-4", collapsed && "flex flex-col items-center")}>
          <Link
            to="/demo"
            onClick={onNavigate}
            title={collapsed ? tr("Try the interactive demo", "Prueba la demo interactiva") : undefined}
            className={cn(
              "flex items-center gap-2 rounded-xl bg-gold px-3 py-2.5 text-sm font-semibold text-emerald-deep shadow-gold transition hover:brightness-105",
              collapsed && "size-10 justify-center px-0",
            )}
          >
            <Play aria-hidden className="size-4 shrink-0" />
            {collapsed ? (
              <span className="sr-only">{tr("Try the interactive demo", "Prueba la demo interactiva")}</span>
            ) : (
              <span>{tr("Try the interactive demo", "Prueba la demo interactiva")}</span>
            )}
          </Link>
          <Link
            to="/os"
            onClick={onNavigate}
            title={collapsed ? "HyperShark OS" : undefined}
            className={cn(
              "mt-2 flex items-center gap-2 rounded-xl border border-dashed border-sidebar-border px-3 py-2 text-xs font-medium text-champagne hover:border-gold/60 hover:text-soft-white",
              collapsed && "size-10 justify-center px-0",
            )}
          >
            <Sparkles aria-hidden className="size-4 shrink-0 text-gold" />
            {collapsed ? <span className="sr-only">HyperShark OS</span> : <span>{tr("Coming later — HyperShark OS", "Más adelante — HyperShark OS")}</span>}
          </Link>
        </div>
      </nav>

      <div className={cn("space-y-3 border-t border-sidebar-border p-3", collapsed && "px-2")}>
        {!collapsed && (
          <div role="group" aria-label={tr("Language", "Idioma")} className="grid grid-cols-2 rounded-full border border-sidebar-border p-0.5 text-xs font-semibold">
            {(["en", "es"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={state.lang === lang}
                onClick={() => setLang(lang)}
                className={cn(
                  "rounded-full py-1.5 transition-colors",
                  state.lang === lang ? "bg-ivory text-emerald-deep" : "text-champagne hover:text-soft-white",
                )}
              >
                {lang === "en" ? "English" : "Español"}
              </button>
            ))}
          </div>
        )}
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-emerald text-xs font-semibold text-gold">
            {initials}
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-soft-white">{state.founderName}</span>
              <span className="block truncate text-[11px] text-champagne/80">{tr("Fictional demo founder", "Fundadora ficticia de demostración")}</span>
            </span>
          )}
        </div>
      </div>
      <NewProjectDialog open={newOpen} onOpenChange={setNewOpen} />
    </div>
  );
}

/** Application frame: emerald sidebar, a fictional-data notice and the page workspace. */
export function AppShell({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  const { state, setState, project, tr } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = state.sidebarCollapsed;

  return (
    <div className="flex min-h-dvh bg-background">
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 transition-[width] duration-300 lg:block print:hidden",
          collapsed ? "w-[72px]" : "w-64",
        )}
      >
        <SidebarBody collapsed={collapsed} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/90 px-3 backdrop-blur-sm sm:px-5 print:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={tr("Open navigation", "Abrir navegación")}>
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 border-0 p-0 [&>button]:text-ivory">
              <SheetTitle className="sr-only">{tr("Navigation", "Navegación")}</SheetTitle>
              <SheetDescription className="sr-only">{tr("Move between the screens of HyperShark.", "Muévete entre las pantallas de HyperShark.")}</SheetDescription>
              <SidebarBody collapsed={false} onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:inline-flex"
            aria-label={collapsed ? tr("Expand sidebar", "Expandir barra lateral") : tr("Collapse sidebar", "Contraer barra lateral")}
            onClick={() => setState((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))}
          >
            {collapsed ? <PanelLeftOpen aria-hidden /> : <PanelLeftClose aria-hidden />}
          </Button>
          <Wordmark tone="dark" className="lg:hidden" />
          <p className="ml-auto min-w-0 truncate rounded-full border border-border bg-soft-white px-3 py-1 text-[11px] font-medium text-muted-foreground">
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-gold align-middle" aria-hidden />
            {project.isDemo
              ? tr("Fictional demonstration data · Simulated AI", "Datos ficticios de demostración · IA simulada")
              : tr("Your draft, saved on this device · Simulated AI", "Tu borrador, guardado en este dispositivo · IA simulada")}
          </p>
        </header>
        <main className={cn("min-w-0 flex-1", !flush && "mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10")}>{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between print:hidden">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow text-gold-deep">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 font-serif text-xl text-muted-foreground italic sm:text-2xl">{subtitle}</p>}
        <span className="gold-rule mt-4" />
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
