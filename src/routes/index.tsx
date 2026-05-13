import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import templateMinimalist from "@/assets/template-minimalist.jpg";
import templateDirector from "@/assets/template-director.jpg";
import templateCreative from "@/assets/template-creative.jpg";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "Curricula — AI Resume Builder for Senior Professionals" },
      {
        name: "description",
        content:
          "Stop staring at a blank page. Curricula's AI drafts compelling, ATS-ready bullet points and resumes that get you noticed by top recruiters.",
      },
      { property: "og:title", content: "Curricula — AI Resume Builder" },
      {
        property: "og:description",
        content:
          "Your professional story, articulated by AI. ATS-optimized resumes in minutes.",
      },
    ],
  }),
});

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="size-8 bg-foreground rounded-lg flex items-center justify-center">
        <div className="size-3 bg-background rotate-45" />
      </div>
      <span className="font-bold tracking-tight text-xl">CURRICULA</span>
    </div>
  );
}

// Animation Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-border"
      >
        <Logo />
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#templates" className="hover:text-foreground transition-colors">Templates</a>
          <a href="#features" className="hover:text-foreground transition-colors">AI Writer</a>
          <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/builder"
            className="text-sm font-medium px-5 py-2.5 bg-foreground text-background rounded-full hover:opacity-90 transition shadow-soft hover:scale-105"
          >
            Create my resume
          </Link>
        </div>
      </motion.nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-24">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="col-span-12 lg:col-span-6 space-y-7"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex size-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-accent" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Powered by Lovable AI
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-serif-italic leading-[1.05] tracking-tight">
              Your professional story, <span className="text-accent">articulated</span> by AI.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Stop staring at a blank page. Curricula drafts compelling, ATS-optimized bullet
              points that get you noticed by top-tier recruiters.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex items-center gap-4 flex-wrap">
              <Link
                to="/builder"
                className="px-7 py-3.5 bg-foreground text-background rounded-full font-semibold text-base md:text-lg hover:opacity-90 transition shadow-elegant hover:scale-105 inline-block"
              >
                Start building free
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="size-9 rounded-full bg-secondary border-2 border-background" />
                  <div className="size-9 rounded-full bg-muted border-2 border-background" />
                  <div className="size-9 rounded-full bg-foreground/20 border-2 border-background" />
                </div>
                <span className="text-sm text-muted-foreground font-medium">
                  Built for senior practitioners
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Builder mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="col-span-12 lg:col-span-6 relative perspective-1000"
          >
            <motion.div 
              whileHover={{ rotateY: -5, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative bg-surface p-6 md:p-8 rounded-3xl border border-border shadow-elegant transform-style-3d"
            >
              <div className="bg-card rounded-xl shadow-soft border border-border overflow-hidden">
                <div className="bg-secondary/60 px-5 py-3 border-b border-border flex items-center justify-between">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    Experience editor
                  </span>
                  <div className="flex gap-1.5">
                    <div className="size-2 rounded-full bg-border" />
                    <div className="size-2 rounded-full bg-border" />
                    <div className="size-2 rounded-full bg-border" />
                  </div>
                </div>
                <div className="p-5 md:p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">
                      Job title
                    </label>
                    <div className="w-full p-3 bg-secondary/60 border border-border rounded-lg text-sm font-medium">
                      Senior Product Designer
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase flex justify-between">
                      AI suggestion <span className="text-accent animate-pulse">Refining…</span>
                    </label>
                    <div className="p-4 border-l-2 border-accent bg-accent/5 rounded-r-lg space-y-3 relative overflow-hidden">
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-accent/10 to-transparent skew-x-12"
                      />
                      <p className="text-sm text-foreground/80 italic font-serif-italic text-base">
                        "Led the redesign of the core dashboard, driving a 40% lift in monthly
                        active users across mobile and web."
                      </p>
                      <div className="flex gap-2 relative z-10">
                        <button className="text-[10px] font-bold bg-accent text-accent-foreground px-2.5 py-1 rounded hover:opacity-90">
                          Keep
                        </button>
                        <button className="text-[10px] font-bold bg-card border border-border text-muted-foreground px-2.5 py-1 rounded hover:bg-secondary">
                          Regenerate
                        </button>
                      </div>
                    </div>
                    <div className="p-4 border-l-2 border-border bg-secondary/40 rounded-r-lg">
                      <p className="text-sm text-muted-foreground italic">
                        Click to generate next bullet…
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating preview */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -right-4 md:-right-8 -bottom-8 w-52 md:w-64 bg-card p-5 shadow-elegant rounded-lg border border-border rotate-[2deg]"
              >
                <div className="h-3 w-24 bg-foreground mb-4" />
                <div className="space-y-2">
                  <div className="h-1.5 w-full bg-muted" />
                  <div className="h-1.5 w-full bg-muted" />
                  <div className="h-1.5 w-4/5 bg-muted" />
                  <div className="h-1.5 w-full bg-muted mt-3 pt-3 border-t border-border" />
                  <div className="h-1.5 w-3/4 bg-muted" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Features (dark) */}
      <section id="features" className="bg-foreground text-background py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-2xl mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-serif-italic leading-tight">
              An editor that works <span className="text-accent">with</span> you.
            </h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-12 gap-6"
          >
            {[
              {
                title: "ATS-ready export",
                body: "Templates stress-tested against major Applicant Tracking Systems so your resume actually gets read.",
              },
              {
                title: "Tailored keywords",
                body: "Paste a job description and our AI suggests the exact keywords recruiters are hunting for.",
              },
              {
                title: "One-click layouts",
                body: "Switch between minimal, executive, and creative layouts instantly with perfect typography.",
              },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="col-span-12 md:col-span-4 p-7 border border-background/10 rounded-2xl hover:bg-background/5 transition-colors group cursor-default"
              >
                <div className="size-11 rounded-full bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {i === 0 ? (
                    <div className="size-3.5 bg-accent rounded-sm" />
                  ) : i === 1 ? (
                    <div className="size-3.5 bg-accent rounded-full" />
                  ) : (
                    <div className="size-3.5 bg-accent rotate-45" />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-background/60 leading-relaxed">{f.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-serif-italic mb-4">Pick your blueprint.</h2>
            <p className="text-muted-foreground">
              Designed by career experts, perfected for every industry.
            </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { name: "The Minimalist", img: templateMinimalist, ring: false },
              { name: "The Director", img: templateDirector, ring: true },
              { name: "The Creative", img: templateCreative, ring: false },
            ].map((t) => (
              <motion.div variants={fadeInUp} key={t.name} className="space-y-4 group cursor-pointer">
                <div
                  className={`w-full aspect-[4/5] bg-secondary rounded-xl overflow-hidden relative ${
                    t.ring ? "outline-2 outline-accent/40" : "outline-1 -outline-offset-1 outline-border"
                  }`}
                >
                  <img
                    src={t.img}
                    alt={`${t.name} resume template`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground group-hover:text-accent transition-colors">
                  {t.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <Link
              to="/builder"
              className="inline-block px-7 py-3.5 bg-foreground text-background rounded-full font-semibold hover:opacity-90 transition shadow-elegant hover:scale-105"
            >
              Start building free
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 bg-surface border-t border-border overflow-hidden">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-10"
        >
          {[
            { n: "01", t: "Pour in your raw notes", b: "Bullet points, job descriptions, half-formed thoughts. We take them all." },
            { n: "02", t: "Let AI tighten the prose", b: "Action verbs, measurable outcomes, recruiter-friendly phrasing — done." },
            { n: "03", t: "Export pixel-perfect PDF", b: "Zero formatting drift. What you see is what arrives in the inbox." },
          ].map((s) => (
            <motion.div variants={fadeInUp} key={s.n} className="space-y-3 relative">
              <span className="text-xs font-mono text-accent">{s.n}</span>
              <h3 className="text-xl font-semibold">{s.t}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.b}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Curricula. Crafted for the next chapter.
        </p>
      </footer>
    </div>
  );
}
