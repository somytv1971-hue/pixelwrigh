import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { n as automationChildren } from "./registry-DZYagpj6.mjs";
import { n as fetchProjects } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { W as Check, Y as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as Route$7, l as Reveal, o as Blobs, u as Words } from "./router-7tbJi8xU.mjs";
import { r as ProjectCard, t as EmptyState } from "./Cards-Dn-uN4L1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services._slug-DuaPI3gG.js
var import_jsx_runtime = require_jsx_runtime();
function ServiceDetail() {
	const { service } = Route$7.useLoaderData();
	const { data: projects = [], isLoading } = useQuery({
		queryKey: ["projects", service.slug],
		queryFn: () => fetchProjects(service.slug)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative pb-24 pt-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground",
					children: service.parent ? "Automation" : "Service"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl mt-4 text-4xl sm:text-6xl lg:text-7xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: service.headline })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 max-w-2xl text-lg text-muted-foreground",
					children: service.intro
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/contact",
					className: "bg-ink group mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-ink-foreground",
					children: ["Discuss this service", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-xl text-3xl sm:text-4xl",
						children: "What you get"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-4",
						children: service.deliverables.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3 border-b border-border pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-brand mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-ink-foreground" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base",
									children: d
								})]
							})
						}, d))
					})]
				}),
				service.slug === "automation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-xl text-3xl sm:text-4xl",
						children: "Automation channels"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: automationChildren.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: c.slug },
							className: "block rounded-3xl border border-border p-6 transition-all hover:-translate-y-1 hover:shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-semibold",
								children: c.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: c.short
							})]
						}, c.slug))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "display-xl text-3xl sm:text-5xl",
							children: [service.name, " projects"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
							children: projects.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i * .05,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, { project: p })
							}, p.id))
						}),
						!isLoading && projects.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
								title: "No projects added for this service yet",
								hint: "Upload work for this service from the admin panel."
							})
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { ServiceDetail as component };
