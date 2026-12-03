import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { r as fetchPublishedPosts } from "./content-BKHdZrJ1.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as Reveal, o as Blobs, u as Words } from "./router-D4MNagV5.mjs";
import { n as PostCard, t as EmptyState } from "./Cards-Cia3lPKO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog.index-DFnRv7zE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BlogIndex() {
	const [tag, setTag] = (0, import_react.useState)("All Posts");
	const { data: posts = [], isLoading } = useQuery({
		queryKey: ["posts"],
		queryFn: () => fetchPublishedPosts()
	});
	const tags = (0, import_react.useMemo)(() => ["All Posts", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))], [posts]);
	const visible = tag === "All Posts" ? posts : posts.filter((p) => p.category === tag);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative px-5 pb-24 pt-16 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-5xl sm:text-7xl lg:text-8xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Blog" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xl text-muted-foreground",
					children: "Notes on design, engineering and automation — written while we build."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex flex-wrap gap-2",
					children: tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTag(t),
						className: `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${tag === t ? "border-transparent bg-ink text-ink-foreground" : "border-border hover:bg-secondary"}`,
						children: t
					}, t))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3",
					children: visible.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .05,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p })
					}, p.id))
				}),
				!isLoading && visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No posts published yet",
						hint: "Write your first article in the admin panel."
					})
				})
			]
		})]
	});
}
//#endregion
export { BlogIndex as component };
