import { useCallback, useEffect, useRef, useState } from "react";

import { useStore } from "../store";
import type { ChatMessage, FieldKey, MentorState, Project } from "../types";
import type { MentorEngine, MentorMessage, MentorTurn } from "./engine";
import { simulatedEngine } from "./simulatedEngine";

/** The one place that names the engine in use. Swap it here to connect a real AI service. */
export const mentorEngine: MentorEngine = simulatedEngine;

let counter = 0;
const newId = () => `m-${Date.now()}-${counter++}`;

function toMessages(messages: MentorMessage[]): ChatMessage[] {
  return messages.map((m) => ({ ...m, id: newId(), role: "mentor" as const }));
}

function applyTurn(mentor: MentorState, turn: MentorTurn): MentorState {
  return {
    ...mentor,
    messages: [...mentor.messages, ...toMessages(turn.messages)],
    suggestions: turn.suggestions,
    awaiting: turn.awaiting,
    asked: turn.awaiting ? [...mentor.asked, turn.awaiting] : mentor.asked,
    pending: turn.proposal,
    finished: turn.finished,
  };
}

/** Drives one project's coaching conversation through the engine and keeps it in the store. */
export function useMentor() {
  const { project, state, updateProject, hydrated } = useStore();
  const [thinking, setThinking] = useState(false);
  const [recentField, setRecentField] = useState<FieldKey | null>(null);
  const [earnedNow, setEarnedNow] = useState<string | null>(null);
  const busy = useRef(false);
  const founderFirstName = state.founderName.split(" ")[0] ?? state.founderName;

  const ask = useCallback(
    async (snapshot: Project) => {
      if (busy.current) return;
      busy.current = true;
      setThinking(true);
      try {
        const turn = await mentorEngine.next({ founderFirstName, project: snapshot });
        updateProject(snapshot.id, (p) => ({ ...p, mentor: applyTurn(p.mentor, turn) }));
      } finally {
        busy.current = false;
        setThinking(false);
      }
    },
    [founderFirstName, updateProject],
  );

  // Open the conversation the first time a project's mentor screen is shown.
  useEffect(() => {
    if (!hydrated) return;
    if (project.mentor.messages.length === 0) void ask(project);
    // Only the project switch or first load should trigger an opening question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, project.id]);

  const send = useCallback(
    async (text: string) => {
      const field = project.mentor.awaiting;
      const trimmed = text.trim();
      if (!trimmed || !field || busy.current) return;
      busy.current = true;
      const founderMsg: ChatMessage = { id: newId(), role: "founder", kind: "text", text: trimmed };
      updateProject(project.id, (p) => ({
        ...p,
        mentor: { ...p.mentor, messages: [...p.mentor.messages, founderMsg], suggestions: [], awaiting: null },
      }));
      setThinking(true);
      try {
        const turn = await mentorEngine.reply({ founderFirstName, project }, field, trimmed);
        updateProject(project.id, (p) => ({ ...p, mentor: applyTurn(p.mentor, turn) }));
      } finally {
        busy.current = false;
        setThinking(false);
      }
    },
    [project, founderFirstName, updateProject],
  );

  const resolve = useCallback(
    (decision: "accept" | "reject", editedValue?: string) => {
      const pending = project.mentor.pending;
      if (!pending) return;
      const value = (editedValue ?? pending.value).trim();
      const accepted = decision === "accept" && value.length > 0;
      const achievement = accepted ? mentorEngine.achievementFor(pending.field) : null;
      const isNew = achievement !== null && !project.earned[achievement];
      const today = new Date().toISOString().slice(0, 10);
      const next: Project = {
        ...project,
        profile: accepted
          ? { ...project.profile, [pending.field]: { value, status: pending.status } }
          : project.profile,
        earned: isNew && achievement ? { ...project.earned, [achievement]: today } : project.earned,
        mentor: { ...project.mentor, pending: null },
      };
      updateProject(project.id, () => next);
      if (accepted) setRecentField(pending.field);
      if (isNew && achievement) setEarnedNow(achievement);
      void ask(next);
    },
    [project, updateProject, ask],
  );

  const restart = useCallback(() => {
    const next: Project = {
      ...project,
      mentor: { messages: [], asked: [], awaiting: null, pending: null, suggestions: [], finished: false },
    };
    updateProject(project.id, () => next);
    void ask(next);
  }, [project, updateProject, ask]);

  return {
    project,
    mentor: project.mentor,
    thinking,
    recentField,
    earnedNow,
    dismissEarned: () => setEarnedNow(null),
    send,
    resolve,
    restart,
    engine: mentorEngine,
  };
}
