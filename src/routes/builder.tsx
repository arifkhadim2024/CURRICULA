import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export const Route = createFileRoute("/builder")({
  component: BuilderPage,
  head: () => ({
    meta: [
      { title: "Builder — Curricula" },
      { name: "description", content: "Build your AI-polished resume with a live preview." },
    ],
  }),
});

type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

type ResumeState = {
  name: string;
  title: string;
  location: string;
  email: string;
  summary: string;
  skills: string;
  experience: Experience[];
  education: string;
};

const initial: ResumeState = {
  name: "Morgan Vanderbilt",
  title: "Senior Product Designer",
  location: "San Francisco, CA",
  email: "morgan@example.com",
  summary:
    "Senior product designer with 8+ years shipping consumer and B2B SaaS at scale. I lead design systems, mentor teams, and obsess over the details users never notice.",
  skills: "Product Strategy, Design Systems, User Research, Prototyping, Motion, Figma",
  experience: [
    {
      id: "1",
      role: "Senior Product Designer",
      company: "Linear Systems",
      period: "2021 — Present",
      bullets: [
        "Led the redesign of the core dashboard, increasing weekly active users by 40%.",
        "Built and shipped the design system used by 60+ engineers across 4 product teams.",
      ],
    },
    {
      id: "2",
      role: "Product Designer",
      company: "Quartz Interface",
      period: "2018 — 2021",
      bullets: ["Owned the onboarding flow redesign that lifted activation 22%."],
    },
  ],
  education: "BFA Interaction Design — RISD, 2018",
};

async function callAI(body: {
  mode: "rewrite" | "summary" | "bullets";
  text: string;
  role?: string;
  company?: string;
}): Promise<string> {
  const res = await fetch("/api/rewrite", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as { text?: string; error?: string };
  if (!res.ok || !data.text) throw new Error(data.error ?? "AI request failed");
  return data.text;
}

type TemplateId = "minimalist" | "director" | "creative";

const TEMPLATES: { id: TemplateId; name: string; tagline: string }[] = [
  { id: "minimalist", name: "Minimalist", tagline: "Clean & timeless" },
  { id: "director", name: "Director", tagline: "Executive serif" },
  { id: "creative", name: "Creative", tagline: "Sidebar accent" },
];

function BuilderPage() {
  const [state, setState] = useState<ResumeState>(initial);
  const [busy, setBusy] = useState<string | null>(null);
  const [template, setTemplate] = useState<TemplateId>("minimalist");

  const updateExp = (id: string, patch: Partial<Experience>) =>
    setState((s) => ({
      ...s,
      experience: s.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));

  const updateBullet = (expId: string, idx: number, value: string) =>
    setState((s) => ({
      ...s,
      experience: s.experience.map((e) =>
        e.id === expId
          ? { ...e, bullets: e.bullets.map((b, i) => (i === idx ? value : b)) }
          : e,
      ),
    }));

  const addBullet = (expId: string) =>
    setState((s) => ({
      ...s,
      experience: s.experience.map((e) =>
        e.id === expId ? { ...e, bullets: [...e.bullets, ""] } : e,
      ),
    }));

  const addExperience = () =>
    setState((s) => ({
      ...s,
      experience: [
        ...s.experience,
        { id: crypto.randomUUID(), role: "", company: "", period: "", bullets: [""] },
      ],
    }));

  const rewriteBullet = async (expId: string, idx: number) => {
    const exp = state.experience.find((e) => e.id === expId);
    if (!exp) return;
    const text = exp.bullets[idx];
    if (!text?.trim()) {
      toast.error("Add some text to rewrite first.");
      return;
    }
    const key = `${expId}-${idx}`;
    setBusy(key);
    try {
      const result = await callAI({ mode: "rewrite", text, role: exp.role, company: exp.company });
      updateBullet(expId, idx, result);
      toast.success("Bullet rewritten.");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const generateSummary = async () => {
    setBusy("summary");
    try {
      const ctx = `Name: ${state.name}\nTitle: ${state.title}\nSkills: ${state.skills}\nExperience: ${state.experience
        .map((e) => `${e.role} at ${e.company} — ${e.bullets.join("; ")}`)
        .join(" | ")}`;
      const result = await callAI({ mode: "summary", text: ctx });
      setState((s) => ({ ...s, summary: result }));
      toast.success("Summary generated.");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <nav className="bg-background/90 backdrop-blur border-b border-border px-4 py-2.5 flex items-center justify-between sticky top-0 z-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-6 bg-foreground rounded-md flex items-center justify-center">
            <div className="size-2 bg-background rotate-45" />
          </div>
          <span className="font-bold tracking-tight text-sm">CURRICULA</span>
        </Link>
        <div className="flex items-center gap-2">
          <TemplateSwitcher value={template} onChange={setTemplate} state={state} />
          <button
            onClick={() => window.print()}
            className="text-xs font-semibold px-3.5 py-1.5 bg-foreground text-background rounded-full hover:opacity-90 transition flex items-center gap-1.5"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
            Export
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-12 gap-6 p-4 md:p-6 max-w-[1600px] mx-auto overflow-hidden">
        {/* Editor */}
        <motion.aside 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="col-span-12 lg:col-span-5 space-y-5 print:hidden"
        >
          <Card title="Profile">
            <Field label="Full name" value={state.name} onChange={(v) => setState((s) => ({ ...s, name: v }))} />
            <Field label="Title" value={state.title} onChange={(v) => setState((s) => ({ ...s, title: v }))} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Location" value={state.location} onChange={(v) => setState((s) => ({ ...s, location: v }))} />
              <Field label="Email" value={state.email} onChange={(v) => setState((s) => ({ ...s, email: v }))} />
            </div>
          </Card>

          <Card
            title="Summary"
            action={
              <AIButton onClick={generateSummary} loading={busy === "summary"}>
                Generate with AI
              </AIButton>
            }
          >
            <textarea
              value={state.summary}
              onChange={(e) => setState((s) => ({ ...s, summary: e.target.value }))}
              rows={4}
              className="w-full text-sm bg-secondary/60 border border-border rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent resize-none transition-shadow"
            />
          </Card>

          <Card title="Skills">
            <Field
              label="Comma-separated"
              value={state.skills}
              onChange={(v) => setState((s) => ({ ...s, skills: v }))}
            />
          </Card>

          <AnimatePresence>
            {state.experience.map((exp) => (
              <motion.div
                key={exp.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  title="Experience"
                  action={
                    <button
                      onClick={() => addBullet(exp.id)}
                      className="text-xs text-accent font-medium hover:underline transition-colors"
                    >
                      + Bullet
                    </button>
                  }
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Role" value={exp.role} onChange={(v) => updateExp(exp.id, { role: v })} />
                    <Field label="Company" value={exp.company} onChange={(v) => updateExp(exp.id, { company: v })} />
                  </div>
                  <Field label="Period" value={exp.period} onChange={(v) => updateExp(exp.id, { period: v })} />
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      Accomplishments
                    </label>
                    <AnimatePresence>
                      {exp.bullets.map((b, i) => (
                        <motion.div 
                          key={i} 
                          layout
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="relative group"
                        >
                          <textarea
                            value={b}
                            onChange={(e) => updateBullet(exp.id, i, e.target.value)}
                            rows={2}
                            className="w-full text-sm bg-secondary/60 border border-border rounded-md px-3 py-2 pr-3 pb-9 outline-none focus:ring-1 focus:ring-accent resize-none transition-shadow"
                          />
                          <div className="absolute bottom-2 right-2">
                            <AIButton
                              onClick={() => rewriteBullet(exp.id, i)}
                              loading={busy === `${exp.id}-${i}`}
                              compact
                            >
                              Rewrite
                            </AIButton>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          <button
            onClick={addExperience}
            className="w-full py-3 border border-dashed border-border rounded-xl text-sm text-muted-foreground hover:bg-background hover:text-foreground transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            + Add experience
          </button>

          <Card title="Education">
            <textarea
              value={state.education}
              onChange={(e) => setState((s) => ({ ...s, education: e.target.value }))}
              rows={2}
              className="w-full text-sm bg-secondary/60 border border-border rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent resize-none transition-shadow"
            />
          </Card>
        </motion.aside>

        {/* Preview */}
        <motion.section 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="col-span-12 lg:col-span-7"
        >
          <div className="lg:sticky lg:top-24">
            <ResumePreview state={state} template={template} />
          </div>
        </motion.section>
      </div>

      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white !important; }
          .print\\:hidden { display: none !important; }
          .resume-page { box-shadow: none !important; border: none !important; padding: 18mm !important; }
        }
      `}</style>
    </div>
  );
}

function TemplateSwitcher({
  value,
  onChange,
  state,
}: {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
  state: ResumeState;
}) {
  const [open, setOpen] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = TEMPLATES.find((t) => t.id === value)!;

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  useEffect(() => {
    if (open) {
      const idx = TEMPLATES.findIndex((t) => t.id === value);
      const start = idx >= 0 ? idx : 0;
      setFocusIdx(start);
      requestAnimationFrame(() => itemRefs.current[start]?.focus());
    }
  }, [open, value]);

  const openMenu = () => setOpen(true);
  const closeMenu = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const moveFocus = (delta: number) => {
    const next = (focusIdx + delta + TEMPLATES.length) % TEMPLATES.length;
    setFocusIdx(next);
    itemRefs.current[next]?.focus();
  };

  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMenu();
    }
  };

  const onMenuKey = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        moveFocus(1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        moveFocus(-1);
        break;
      case "Home":
        e.preventDefault();
        setFocusIdx(0);
        itemRefs.current[0]?.focus();
        break;
      case "End": {
        e.preventDefault();
        const last = TEMPLATES.length - 1;
        setFocusIdx(last);
        itemRefs.current[last]?.focus();
        break;
      }
      case "Enter":
      case " ":
        e.preventDefault();
        onChange(TEMPLATES[focusIdx].id);
        closeMenu();
        break;
      case "Escape":
        e.preventDefault();
        closeMenu();
        break;
      case "Tab":
        closeMenu(false);
        break;
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        ref={triggerRef}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Template: ${current.name}. Press Enter to change.`}
        className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 bg-secondary/60 border border-border rounded-full hover:bg-secondary transition focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
      >
        <div className="size-7 rounded-full overflow-hidden ring-1 ring-border bg-white">
          <TemplateThumb id={value} state={state} />
        </div>
        <span className="text-xs font-medium hidden sm:inline">{current.name}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`text-muted-foreground transition ${open ? "rotate-180" : ""}`}>
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>
      {open && (
        <div
          role="listbox"
          aria-label="Resume templates"
          aria-activedescendant={`tpl-opt-${TEMPLATES[focusIdx].id}`}
          onKeyDown={onMenuKey}
          className="absolute right-0 mt-2 w-[340px] bg-background border border-border rounded-2xl shadow-elegant p-2 z-30"
        >
          <div className="px-2 pt-1.5 pb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Templates
            </span>
            <span className="text-[9px] text-muted-foreground/70 hidden sm:inline">
              ← → to move · Enter to select · Esc
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {TEMPLATES.map((t, i) => {
              const active = t.id === value;
              const focused = i === focusIdx;
              return (
                <button
                  key={t.id}
                  id={`tpl-opt-${t.id}`}
                  role="option"
                  aria-selected={active}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  tabIndex={focused ? 0 : -1}
                  onClick={() => {
                    onChange(t.id);
                    closeMenu();
                  }}
                  onMouseEnter={() => setFocusIdx(i)}
                  className={`group text-left rounded-xl p-1.5 border transition focus:outline-none ${
                    active
                      ? "border-foreground bg-secondary/60"
                      : focused
                      ? "border-border bg-secondary/40"
                      : "border-transparent hover:bg-secondary/40"
                  } ${focused ? "ring-2 ring-accent" : ""}`}
                >
                  <div className={`aspect-[1/1.414] rounded-md overflow-hidden bg-white ring-1 ${active ? "ring-foreground" : "ring-border"}`}>
                    <TemplateThumb id={t.id} state={state} />
                  </div>
                  <div className="mt-1.5 px-0.5">
                    <div className="text-[11px] font-semibold flex items-center gap-1">
                      {t.name}
                      {active && <span className="size-1 bg-foreground rounded-full" />}
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">{t.tagline}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function TemplateThumb({ id, state }: { id: TemplateId; state: ResumeState }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      setW(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const REF_W = 600;
  const scale = w > 0 ? w / REF_W : 0;
  const Comp =
    id === "minimalist"
      ? MinimalistTemplate
      : id === "director"
      ? DirectorTemplate
      : CreativeTemplate;

  return (
    <div ref={ref} className="w-full h-full overflow-hidden bg-white pointer-events-none select-none">
      {scale > 0 && (
        <div
          style={{
            width: REF_W,
            height: REF_W * 1.414,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <Comp state={state} />
        </div>
      )}
    </div>
  );
}

function Card({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <motion.div layout className="bg-background rounded-2xl border border-border p-5 shadow-soft space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold flex items-center gap-2">
          <span className="size-1.5 bg-foreground rounded-full" />
          {title}
        </h2>
        {action}
      </div>
      <div className="space-y-3">{children}</div>
    </motion.div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm bg-secondary/60 border border-border rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}

function AIButton({
  onClick,
  loading,
  compact,
  children,
}: {
  onClick: () => void;
  loading?: boolean;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`flex items-center gap-1.5 ${
        compact ? "py-1 pl-1 pr-2 text-[10px]" : "py-1.5 pl-1.5 pr-3 text-[11px]"
      } bg-foreground text-background font-bold rounded-md hover:opacity-90 transition disabled:opacity-50`}
    >
      <span
        className={`${
          compact ? "size-3.5 text-[7px]" : "size-4 text-[8px]"
        } bg-background/20 rounded-sm grid place-items-center font-bold shrink-0`}
      >
        {loading ? "…" : "AI"}
      </span>
      {children}
    </button>
  );
}

function ResumePreview({ state, template }: { state: ResumeState; template: TemplateId }) {
  return (
    <div className="bg-secondary/40 p-3 md:p-8 rounded-2xl border border-border transition-colors">
      <div className="resume-page aspect-[1/1.414] bg-white shadow-elegant rounded-sm overflow-hidden ring-1 ring-black/5 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={template}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {template === "minimalist" && <MinimalistTemplate state={state} />}
            {template === "director" && <DirectorTemplate state={state} />}
            {template === "creative" && <CreativeTemplate state={state} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function MinimalistTemplate({ state }: { state: ResumeState }) {
  return (
    <div className="p-8 md:p-12 h-full">
      <header className="mb-8 pb-5 border-b-2 border-zinc-900">
        <h2 className="text-3xl font-semibold text-zinc-900 tracking-tight">{state.name}</h2>
        <p className="text-sm text-zinc-500 mt-1">
          {state.title} {state.location && `• ${state.location}`} {state.email && `• ${state.email}`}
        </p>
      </header>
      {state.summary && (
        <Section title="Summary">
          <p className="text-[13px] leading-relaxed text-zinc-700">{state.summary}</p>
        </Section>
      )}
      <Section title="Experience">
        <div className="space-y-5">
          {state.experience.map((e) => (
            <div key={e.id}>
              <div className="flex justify-between items-baseline">
                <h4 className="text-sm font-semibold text-zinc-900">{e.company || "Company"}</h4>
                <span className="text-xs text-zinc-500">{e.period}</span>
              </div>
              <p className="text-xs font-medium text-zinc-700 italic mb-2">{e.role}</p>
              <ul className="space-y-1.5">
                {e.bullets.filter((b) => b.trim()).map((b, i) => (
                  <li key={i} className="text-[12px] text-zinc-700 leading-relaxed flex gap-2">
                    <span className="shrink-0 text-zinc-400">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      {state.skills && (
        <Section title="Skills">
          <p className="text-[12px] text-zinc-700 leading-relaxed">{state.skills}</p>
        </Section>
      )}
      {state.education && (
        <Section title="Education">
          <p className="text-[12px] text-zinc-700 leading-relaxed">{state.education}</p>
        </Section>
      )}
    </div>
  );
}

function DirectorTemplate({ state }: { state: ResumeState }) {
  return (
    <div className="p-8 md:p-14 h-full" style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}>
      <header className="mb-10 text-center">
        <h2 className="text-4xl text-zinc-900 tracking-tight">{state.name}</h2>
        <div className="mt-3 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-zinc-600" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          <span>{state.title}</span>
          {state.location && <><span className="text-zinc-300">/</span><span>{state.location}</span></>}
          {state.email && <><span className="text-zinc-300">/</span><span>{state.email}</span></>}
        </div>
        <div className="mt-5 mx-auto h-px w-16 bg-zinc-900" />
      </header>
      {state.summary && (
        <p className="text-[14px] leading-relaxed text-zinc-700 italic text-center mb-8 max-w-prose mx-auto">
          "{state.summary}"
        </p>
      )}
      <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        <DirectorSection title="Experience">
          <div className="space-y-5">
            {state.experience.map((e) => (
              <div key={e.id} className="grid grid-cols-[100px_1fr] gap-4">
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider pt-0.5">{e.period}</span>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900">{e.role}</h4>
                  <p className="text-xs text-zinc-500 mb-2">{e.company}</p>
                  <ul className="space-y-1">
                    {e.bullets.filter((b) => b.trim()).map((b, i) => (
                      <li key={i} className="text-[12px] text-zinc-700 leading-relaxed">— {b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </DirectorSection>
        {state.skills && (
          <DirectorSection title="Expertise">
            <p className="text-[12px] text-zinc-700 leading-relaxed">{state.skills}</p>
          </DirectorSection>
        )}
        {state.education && (
          <DirectorSection title="Education">
            <p className="text-[12px] text-zinc-700 leading-relaxed">{state.education}</p>
          </DirectorSection>
        )}
      </div>
    </div>
  );
}

function DirectorSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7 grid grid-cols-[100px_1fr] gap-4">
      <h3 className="text-[10px] font-semibold text-zinc-900 uppercase tracking-[0.25em]">{title}</h3>
      <div>{children}</div>
    </section>
  );
}

function CreativeTemplate({ state }: { state: ResumeState }) {
  return (
    <div className="grid grid-cols-[35%_1fr] h-full">
      <aside className="bg-zinc-900 text-white p-7 md:p-9">
        <h2 className="text-2xl font-bold tracking-tight leading-tight">{state.name}</h2>
        <p className="text-[11px] uppercase tracking-widest text-zinc-400 mt-2">{state.title}</p>
        <div className="mt-6 space-y-1 text-[11px] text-zinc-300">
          {state.location && <p>{state.location}</p>}
          {state.email && <p className="break-all">{state.email}</p>}
        </div>
        {state.skills && (
          <div className="mt-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-1.5">
              {state.skills.split(",").map((s, i) => (
                <span key={i} className="text-[10px] px-2 py-1 bg-white/10 rounded">{s.trim()}</span>
              ))}
            </div>
          </div>
        )}
        {state.education && (
          <div className="mt-8">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500 mb-2">Education</h3>
            <p className="text-[11px] text-zinc-300 leading-relaxed">{state.education}</p>
          </div>
        )}
      </aside>
      <main className="p-7 md:p-9">
        {state.summary && (
          <section className="mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-2">Profile</h3>
            <p className="text-[13px] leading-relaxed text-zinc-700">{state.summary}</p>
          </section>
        )}
        <section>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-3">Experience</h3>
          <div className="space-y-5">
            {state.experience.map((e) => (
              <div key={e.id} className="relative pl-4 border-l-2 border-zinc-200">
                <div className="absolute -left-[5px] top-1 size-2 bg-accent rounded-full" />
                <h4 className="text-sm font-bold text-zinc-900">{e.role}</h4>
                <p className="text-[11px] text-zinc-500 mb-1.5">{e.company} · {e.period}</p>
                <ul className="space-y-1">
                  {e.bullets.filter((b) => b.trim()).map((b, i) => (
                    <li key={i} className="text-[12px] text-zinc-700 leading-relaxed">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h3 className="text-[10px] font-semibold text-zinc-400 uppercase tracking-[0.2em] border-b border-zinc-100 pb-2 mb-3">
        {title}
      </h3>
      {children}
    </section>
  );
}
