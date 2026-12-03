import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { i as formatDate, r as fetchPublishedPosts } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { X as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as Route$9 } from "./router-D4MNagV5.mjs";
import { t as Markdown } from "./Markdown-bHOkhEuy.mjs";
import { n as PostCard } from "./Cards-Cia3lPKO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-mdfkZB56.js
var import_jsx_runtime = require_jsx_runtime();
function BlogPost() {
	const { post } = Route$9.useLoaderData();
	const { data: all = [] } = useQuery({
		queryKey: ["posts"],
		queryFn: () => fetchPublishedPosts()
	});
	const related = all.filter((p) => p.id !== post.id).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "px-5 pb-24 pt-12 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/blog",
					className: "inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " All articles"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-primary",
					children: post.category
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl mt-4 text-4xl sm:text-5xl",
					children: post.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 text-sm text-muted-foreground",
					children: [
						formatDate(post.published_at ?? post.created_at),
						" · ",
						post.read_minutes,
						" min read"
					]
				}),
				post.excerpt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-lg text-muted-foreground",
					children: post.excerpt
				}) : null,
				post.cover_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: post.cover_url,
					alt: post.title,
					className: "shadow-soft mt-10 aspect-[16/9] w-full rounded-3xl object-cover"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { content: post.content })
				}),
				post.tags?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 flex flex-wrap gap-2 border-t border-border pt-8",
					children: post.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-secondary px-3 py-1 text-xs font-medium",
						children: ["#", t]
					}, t))
				}) : null
			]
		}), related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mt-24 max-w-7xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display-xl text-3xl sm:text-4xl",
				children: "Keep reading"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
				children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			})]
		})]
	});
}
//#endregion
export { BlogPost as component };
