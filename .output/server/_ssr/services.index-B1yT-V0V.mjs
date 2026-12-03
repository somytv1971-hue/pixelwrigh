import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { f as topServices, n as automationChildren } from "./registry-C4RDx9Jd.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Y as ArrowRight } from "../_libs/lucide-react.mjs";
import { l as Reveal, o as Blobs, u as Words } from "./router-D4MNagV5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services.index-B1yT-V0V.js
var import_jsx_runtime = require_jsx_runtime();
function ServicesIndex() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative px-5 pb-24 pt-16 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-5xl sm:text-7xl lg:text-8xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Services" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xl text-muted-foreground",
					children: "Four core practices, one senior team. Pick a starting point and we shape the rest around your goals."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 divide-y divide-border border-y border-border",
					children: topServices.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .05,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: s.slug },
							className: "group grid gap-4 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-bold transition-colors group-hover:text-primary sm:text-4xl",
									children: s.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: s.short
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-6 w-6 shrink-0 transition-transform group-hover:translate-x-2" })
							]
						})
					}, s.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-xl text-3xl sm:text-4xl",
						children: "Automation, in detail"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: automationChildren.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/services/$slug",
								params: { slug: s.slug },
								className: "block h-full rounded-3xl border border-border p-6 transition-all hover:-translate-y-1 hover:shadow-soft",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg font-semibold",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground",
									children: s.short
								})]
							})
						}, s.slug))
					})]
				})
			]
		})]
	});
}
//#endregion
export { ServicesIndex as component };
