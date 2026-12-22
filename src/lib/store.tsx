import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { createBlankProject, createDemoProject, DEMO_PROJECT_ID } from "./data";
import type { AppState, Lang, Project } from "./types";

const STORAGE_KEY = "hypershark.state.v1";

function defaultState(): AppState {
  return {
    lang: "en",
    founderName: "Sofia Rivera",
    activeProjectId: DEMO_PROJECT_ID,
    projects: [createDemoProject()],
    sidebarCollapsed: false,
    demo: { step: 1, accepted: false },
  };
}

interface Store {
  state: AppState;
  hydrated: boolean;
  project: Project;
  setState: (updater: (prev: AppState) => AppState) => void;
  updateProject: (id: string, updater: (p: Project) => Project) => void;
  setLang: (lang: Lang) => void;
  selectProject: (id: string) => void;
  addProject: (name: string, idea: string) => string;
  resetDemo: () => void;
  resetAll: () => void;
  tr: (en: string, es: string) => string;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setRaw] = useState<AppState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  // Saved progress is read after the first render so server and browser output match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<AppState>;
        if (Array.isArray(saved.projects) && saved.projects.length > 0) {
          setRaw({ ...defaultState(), ...saved } as AppState);
        }
      }
    } catch {
      // Unreadable saved data: keep the defaults.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage unavailable: progress simply is not kept.
    }
  }, [state, hydrated]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
  }, [state.lang]);

  const setState = useCallback((updater: (prev: AppState) => AppState) => setRaw(updater), []);

  const updateProject = useCallback((id: string, updater: (p: Project) => Project) => {
    setRaw((prev) => ({ ...prev, projects: prev.projects.map((p) => (p.id === id ? updater(p) : p)) }));
  }, []);

  const setLang = useCallback((lang: Lang) => setRaw((prev) => ({ ...prev, lang })), []);
  const selectProject = useCallback(
    (id: string) => setRaw((prev) => ({ ...prev, activeProjectId: id })),
    [],
  );

  const addProject = useCallback((name: string, idea: string) => {
    const id = `project-${Date.now()}`;
    setRaw((prev) => ({
      ...prev,
      projects: [...prev.projects, createBlankProject(id, name, idea)],
      activeProjectId: id,
    }));
    return id;
  }, []);

  const resetDemo = useCallback(
    () => setRaw((prev) => ({ ...prev, demo: { step: 1, accepted: false } })),
    [],
  );
  const resetAll = useCallback(() => setRaw((prev) => ({ ...defaultState(), lang: prev.lang })), []);

  const value = useMemo<Store>(() => {
    const project =
      state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0] ?? createDemoProject();
    return {
      state,
      hydrated,
      project,
      setState,
      updateProject,
      setLang,
      selectProject,
      addProject,
      resetDemo,
      resetAll,
      tr: (en, es) => (state.lang === "es" ? es : en),
    };
  }, [state, hydrated, setState, updateProject, setLang, selectProject, addProject, resetDemo, resetAll]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
