import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { o as interests, r as budgets, u as site } from "./registry-C4RDx9Jd.mjs";
import { L as isRedirect, S as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as LoaderCircle, Y as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { o as Blobs, u as Words } from "./router-D4MNagV5.mjs";
import { i as getServerFnById, n as createServerFn, r as TSS_SERVER_FUNCTION } from "./server-rGRrhzU4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CtF8-xoq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitLead = createServerFn({ method: "POST" }).validator((data) => {
	const raw = data ?? {};
	const name = String(raw["name"] ?? "").trim().slice(0, 120);
	const email = String(raw["email"] ?? "").trim().slice(0, 200);
	const message = String(raw["message"] ?? "").trim().slice(0, 4e3);
	const budget = raw["budget"] ? String(raw["budget"]).slice(0, 60) : null;
	const interests = Array.isArray(raw["interests"]) ? raw["interests"].map((i) => String(i).slice(0, 80)).slice(0, 20) : [];
	if (!name || !message) throw new Error("Name and project details are required.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("A valid email is required.");
	return {
		name,
		email,
		message,
		budget,
		interests
	};
}).handler(createSsrRpc("e211e8c27eee0a1053129b7769a37cb2e31b3dc869a84a1c647eee19cfb57993"));
function Chip({ label, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${active ? "border-transparent bg-ink text-ink-foreground" : "border-border hover:-translate-y-0.5 hover:bg-secondary"}`,
		children: label
	});
}
function Contact() {
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [budget, setBudget] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [details, setDetails] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const sendLead = useServerFn(submitLead);
	const toggle = (item) => setSelected((prev) => prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]);
	const submit = async (e) => {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !details.trim()) {
			toast.error("Name, email and project details are required.");
			return;
		}
		setSending(true);
		try {
			await sendLead({ data: {
				name: name.trim(),
				email: email.trim(),
				interests: selected,
				budget: budget || null,
				message: details.trim()
			} });
		} catch {
			setSending(false);
			toast.error("Something went wrong. Please email us directly.");
			return;
		}
		setSending(false);
		setDone(true);
		toast.success("Thanks! We'll get back to you within one business day.");
		setName("");
		setEmail("");
		setDetails("");
		setSelected([]);
		setBudget("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative px-5 pb-24 pt-16 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "display-xl text-5xl sm:text-7xl lg:text-8xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Hey! Tell us all" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, {
							text: "the things",
							className: "text-gradient"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "mt-16 space-y-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl font-semibold",
							children: "I'm interested in..."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: interests.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: i,
								active: selected.includes(i),
								onClick: () => toggle(i)
							}, i))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-8 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-muted-foreground",
									children: "Your name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "Jane Doe",
									className: "mt-3 w-full border-b border-border bg-transparent pb-3 text-lg outline-none transition-colors focus:border-primary"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-muted-foreground",
									children: "Your email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "jane@company.com",
									className: "mt-3 w-full border-b border-border bg-transparent pb-3 text-lg outline-none transition-colors focus:border-primary"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium text-muted-foreground",
								children: "Tell us about your project"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: details,
								onChange: (e) => setDetails(e.target.value),
								rows: 4,
								placeholder: "Goals, timeline, links to anything relevant...",
								className: "mt-3 w-full resize-none border-b border-border bg-transparent pb-3 text-lg outline-none transition-colors focus:border-primary"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl font-semibold",
							children: "Project budget (USD)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: budgets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								label: b,
								active: budget === b,
								onClick: () => setBudget(b === budget ? "" : b)
							}, b))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: sending,
								className: "bg-ink group inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-ink-foreground disabled:opacity-60",
								children: [
									sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : null,
									"Send request",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })
								]
							}), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Request received — talk soon."
							}) : null]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-24 border-t border-border pt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground",
							children: "Availability & Timezones"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base font-medium leading-relaxed",
							children: site.office
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-secondary/30 px-6 py-3.5 sm:text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground",
								children: "Response Time"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium text-foreground",
								children: "Within 24 hours on business days"
							})]
						})]
					})
				})
			]
		})]
	});
}
//#endregion
export { Contact as component };
