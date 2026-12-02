import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { i as formatDate } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { J as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { c as MaskReveal, p as Tilt } from "./router-7tbJi8xU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Cards-Dn-uN4L1.js
var import_jsx_runtime = require_jsx_runtime();
function ProjectCard({ project }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tilt, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MaskReveal, {
		className: "relative aspect-[4/3] w-full rounded-3xl bg-secondary",
		children: [project.cover_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: project.cover_url,
			alt: project.title,
			loading: "lazy",
			className: "h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-brand h-full w-full opacity-70 transition-transform duration-[900ms] group-hover:scale-110" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" })]
	}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5 flex items-start justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-semibold",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "story-link",
					children: project.title
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				className: "mt-1 line-clamp-2 text-sm text-muted-foreground",
				initial: {
					opacity: 0,
					y: 8
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					duration: .6,
					delay: .1
				},
				children: project.summary
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1.5" })]
	})] });
	return project.live_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: project.live_url,
		target: "_blank",
		rel: "noreferrer",
		"data-cursor-label": "View",
		className: "group block",
		children: body
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "group block",
		"data-cursor-label": "View",
		children: body
	});
}
function PostCard({ post }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/blog/$slug",
		params: { slug: post.slug },
		"data-cursor-label": "Read",
		className: "group block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tilt, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MaskReveal, {
				className: "relative aspect-[16/10] w-full rounded-3xl bg-secondary",
				children: [post.cover_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: post.cover_url,
					alt: post.title,
					loading: "lazy",
					className: "h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-brand h-full w-full opacity-70 transition-transform duration-[900ms] group-hover:scale-110" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-4 top-4 z-10 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur transition-transform duration-500 group-hover:-translate-y-0.5",
					children: post.category
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 text-base font-semibold leading-snug transition-colors group-hover:text-primary",
				children: post.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: [
					formatDate(post.published_at ?? post.created_at),
					" · ",
					post.read_minutes,
					" min read"
				]
			})
		]
	});
}
function EmptyState({ title, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl border border-dashed border-border px-6 py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-lg font-semibold",
			children: title
		}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted-foreground",
			children: hint
		}) : null]
	});
}
//#endregion
export { PostCard as n, ProjectCard as r, EmptyState as t };
