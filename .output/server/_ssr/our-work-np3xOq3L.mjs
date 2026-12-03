import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { l as services } from "./registry-C4RDx9Jd.mjs";
import { n as fetchProjects } from "./content-BKHdZrJ1.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as Reveal, o as Blobs, u as Words } from "./router-D4MNagV5.mjs";
import { r as ProjectCard, t as EmptyState } from "./Cards-Cia3lPKO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/our-work-np3xOq3L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OurWork() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const { data: projects = [], isLoading } = useQuery({
		queryKey: ["projects"],
		queryFn: () => fetchProjects()
	});
	const visible = filter === "all" ? projects : projects.filter((p) => p.service_slug === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative px-5 pb-24 pt-16 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-5xl sm:text-7xl lg:text-8xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Our work" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xl text-muted-foreground",
					children: "Products and platforms we designed, built and keep improving."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex flex-wrap gap-2",
					children: [{
						slug: "all",
						name: "All"
					}, ...services].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilter(s.slug),
						className: `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === s.slug ? "border-transparent bg-ink text-ink-foreground" : "border-border hover:bg-secondary"}`,
						children: s.name
					}, s.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
					children: visible.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .05,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, { project: p })
					}, p.id))
				}),
				!isLoading && visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No projects here yet",
						hint: "Upload projects from the admin panel."
					})
				})
			]
		})]
	});
}
//#endregion
export { OurWork as component };
