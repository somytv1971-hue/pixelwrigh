import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Blobs, Words } from "@/components/site/Reveal";
import { submitLead } from "@/lib/leads.functions";
import { budgets, interests, site } from "@/lib/site";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${site.name}` },
      {
        name: "description",
        content: "Tell us about your project — websites, e-commerce, SaaS or automation. We reply within a day.",
      },
      { property: "og:title", content: `Contact — ${site.name}` },
      { property: "og:description", content: "Hey! Tell us all the things about your project." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/contact` }],
  }),
  component: Contact,
});

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
        active
          ? "border-transparent bg-ink text-ink-foreground"
          : "border-border hover:-translate-y-0.5 hover:bg-secondary"
      }`}
    >
      {label}
    </button>
  );
}

const labelClass = "text-sm font-medium text-[#2c4a70] dark:text-foreground";
const inputClass =
  "mt-2 w-full rounded-2xl border border-[#b9cde2] bg-white/80 px-4 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-[#8ea6bf] focus:border-primary dark:border-border dark:bg-background/50 dark:placeholder:text-muted-foreground/60";

function Contact() {
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [details, setDetails] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const sendLead = useServerFn(submitLead);

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      toast.error("Full name, email and project details are required.");
      return;
    }
    const metaLines = [
      company.trim() ? `Company: ${company.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      website.trim() ? `Website: ${website.trim()}` : null,
    ].filter(Boolean);
    const fullMessage = `${metaLines.join("\n")}\n\n${details.trim()}`;

    setSending(true);
    try {
      await sendLead({
        data: {
          name: name.trim(),
          email: email.trim(),
          interests: selected,
          budget: budget || null,
          message: fullMessage,
        },
      });
    } catch {
      setSending(false);
      toast.error("Something went wrong. Please email us directly.");
      return;
    }
    setSending(false);
    setDone(true);
    toast.success("Thanks! We'll get back to you within one business day.");
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setWebsite("");
    setDetails("");
    setSelected([]);
    setBudget("");
  };


  return (
    <main className="relative px-5 pb-24 pt-16 lg:px-8">
      <Blobs />
      <div className="mx-auto max-w-4xl">
        <h1 className="display-xl text-5xl sm:text-7xl lg:text-8xl">
          <Words text="Hey! Tell us all" />
          <br />
          <Words text="the things" className="text-gradient" />
        </h1>
        <p className="mt-6 text-base text-muted-foreground">Standard sites in 7–14 days, fixed price agreed in writing. Prefer chat? <a className="font-semibold underline underline-offset-4" href="https://wa.me/8801568793292" target="_blank" rel="noreferrer">WhatsApp us</a> or <a className="font-semibold underline underline-offset-4" href={site.meetingUrl} target="_blank" rel="noreferrer">book a free call</a>.</p>

        <form onSubmit={submit} className="mt-16 space-y-14">
          <fieldset>
            <legend className="font-display text-2xl font-semibold">I'm interested in...</legend>
            <div className="mt-6 flex flex-wrap gap-3">
              {interests.map((i) => (
                <Chip key={i} label={i} active={selected.includes(i)} onClick={() => toggle(i)} />
              ))}
            </div>
          </fieldset>

          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Full name *</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Company</span>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Ltd"
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Email *</span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@acme.com"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Phone (optional)</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+353 87 123 4567"
                  className={inputClass}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Website</span>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="yoursite.com"
                className={inputClass}
              />
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>Tell us about your project *</span>
            <textarea
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
              placeholder="Goals, timeline, links to anything relevant..."
              className={`${inputClass} resize-none`}
            />
          </label>

          <fieldset>
            <legend className="font-display text-2xl font-semibold">Project budget (USD)</legend>
            <div className="mt-6 flex flex-wrap gap-3">
              {budgets.map((b) => (
                <Chip key={b} label={b} active={budget === b} onClick={() => setBudget(b === budget ? "" : b)} />
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="submit"
              disabled={sending}
              className="bg-ink group inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-ink-foreground disabled:opacity-60"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Send request
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            {done ? <p className="text-sm text-muted-foreground">Request received — talk soon.</p> : null}
          </div>
        </form>

        <div className="mt-24 border-t border-border pt-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Availability & Timezones
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed">{site.office}</p>
            </div>
            <div className="rounded-2xl border border-border bg-secondary/30 px-6 py-3.5 sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Response Time
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">Within 24 hours on business days</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
