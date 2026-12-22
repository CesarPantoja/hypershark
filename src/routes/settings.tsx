import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { useStore } from "@/lib/store";
export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — HyperShark" },
      {
        name: "description",
        content: "Personalize your prototype and reset fictional demo progress.",
      },
      { property: "og:title", content: "Settings — HyperShark" },
      { property: "og:description", content: "Your space, your preferences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Settings,
});
function Settings() {
  const { state, setState, setLang, resetAll, tr } = useStore();
  const [name, setName] = useState(state.founderName);
  const [confirm, setConfirm] = useState(false);
  return (
    <AppShell>
      <PageHeader
        title={tr("Your space. Your preferences.", "Tu espacio. Tus preferencias.")}
        eyebrow={tr("Settings", "Ajustes")}
      />
      <div className="max-w-2xl space-y-6">
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Founder profile</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sofia Rivera is the fictional demo founder. Change the display name for your own
            walkthrough.
          </p>
          <Label htmlFor="founder-name" className="mt-5 block">
            Display name
          </Label>
          <Input
            id="founder-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2"
          />
          <Button
            variant="gold"
            className="mt-4"
            disabled={!name.trim()}
            onClick={() => {
              setState((p) => ({ ...p, founderName: name.trim() }));
              toast.success("Profile saved on this device.");
            }}
          >
            Save profile
          </Button>
        </section>
        <section className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Language</h2>
          <div className="mt-4 flex gap-3">
            {(["en", "es"] as const).map((l) => (
              <Button
                key={l}
                variant={state.lang === l ? "default" : "outline"}
                onClick={() => setLang(l)}
              >
                {l === "en" ? "English" : "Español"}
              </Button>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Navigation, coaching controls and key screens are translated. Fictional reports,
            business content and scripted mentor examples remain in English.
          </p>
        </section>
        <section className="rounded-2xl border border-rose/40 bg-rose-soft p-6">
          <h2 className="font-display text-xl">Demo & saved progress</h2>
          <p className="mt-2 text-sm leading-relaxed">
            This prototype saves its fictional projects and progress on this device only. No account
            or external AI service is connected.
          </p>
          <Button variant="outline" className="mt-4" onClick={() => setConfirm(true)}>
            Reset all demo data
          </Button>
        </section>
      </div>
      <AlertDialog open={confirm} onOpenChange={setConfirm}>
        <AlertDialogContent>
          <AlertDialogTitle>Reset this prototype?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes all local projects and restores the fictional Nourish demo. This cannot be
            undone.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                resetAll();
                setName("Sofia Rivera");
                toast.success("Demo data restored.");
              }}
            >
              Reset all data
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
