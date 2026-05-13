import "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { generateText } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway";

type Body = {
  role?: string;
  company?: string;
  text?: string;
  mode?: "rewrite" | "summary" | "bullets";
};

export const Route = createFileRoute("/api/rewrite")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const body = (await request.json()) as Body;
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "Missing LOVABLE_API_KEY" }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }

        const gateway = createLovableAiGatewayProvider(apiKey);
        const model = gateway("google/gemini-3-flash-preview");

        const mode = body.mode ?? "rewrite";

        const system =
          mode === "summary"
            ? "You write crisp, confident professional summaries for senior resumes. 2–3 sentences, first person omitted, no clichés, no fluff. Output plain text only — no markdown, no quotes."
            : mode === "bullets"
              ? "You generate 3 high-impact resume bullet points from rough notes. Each bullet starts with a strong action verb, includes a measurable outcome where possible, and stays under 22 words. Output exactly 3 lines, each starting with '• '. No preamble, no markdown."
              : "You rewrite resume bullets to be more impactful, specific, and recruiter-ready. Lead with action verbs, add measurable outcomes, cut filler. Keep under 26 words. Output the single rewritten line only — no quotes, no preamble, no markdown.";

        const context = [
          body.role ? `Role: ${body.role}` : null,
          body.company ? `Company: ${body.company}` : null,
        ]
          .filter(Boolean)
          .join("\n");

        const prompt = `${context ? context + "\n\n" : ""}Input:\n${body.text ?? ""}`;

        try {
          const { text } = await generateText({ model, system, prompt });
          return new Response(JSON.stringify({ text: text.trim() }), {
            headers: { "content-type": "application/json" },
          });
        } catch (err) {
          const status = (err as { status?: number })?.status;
          const message =
            status === 429
              ? "Rate limit reached. Please try again in a moment."
              : status === 402
                ? "AI credits exhausted. Add credits in Settings → Workspace → Usage."
                : "AI request failed. Please try again.";
          return new Response(JSON.stringify({ error: message }), {
            status: status ?? 500,
            headers: { "content-type": "application/json" },
          });
        }
      },
    },
  },
});
