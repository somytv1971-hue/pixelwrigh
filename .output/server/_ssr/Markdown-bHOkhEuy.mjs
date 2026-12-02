import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { t as Markdown$1 } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Markdown-bHOkhEuy.js
var import_jsx_runtime = require_jsx_runtime();
function isVideoUrl(url) {
	if (!url) return false;
	const cleanUrl = url.toLowerCase().split("?")[0] || "";
	return cleanUrl.endsWith(".mp4") || cleanUrl.endsWith(".webm") || cleanUrl.endsWith(".ogg") || cleanUrl.endsWith(".mov") || cleanUrl.endsWith(".m4v") || url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com");
}
function getYouTubeEmbedUrl(url) {
	try {
		const parsed = new URL(url);
		if (parsed.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
		if (parsed.hostname.includes("youtube.com")) {
			const v = parsed.searchParams.get("v");
			if (v) return `https://www.youtube.com/embed/${v}`;
			const match = parsed.pathname.match(/\/embed\/([a-zA-Z0-9_-]+)/);
			if (match) return `https://www.youtube.com/embed/${match[1]}`;
		}
	} catch {
		const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
		if (match?.[1]) return `https://www.youtube.com/embed/${match[1]}`;
	}
	return null;
}
function getVimeoEmbedUrl(url) {
	const match = url.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|video\/|)(\d+)(?:$|\/|\?)/);
	if (match?.[3]) return `https://player.vimeo.com/video/${match[3]}`;
	return null;
}
function isHtmlContent(str) {
	if (!str) return false;
	return /<(p|h1|h2|h3|h4|h5|h6|div|video|iframe|blockquote|ul|ol|table|strong|em|img|hr)\b[^>]*>/i.test(str);
}
function Markdown({ content, className }) {
	if (isHtmlContent(content)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `prose-agency ${className ?? ""}`,
		dangerouslySetInnerHTML: { __html: content }
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `prose-agency ${className ?? ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown$1, {
			remarkPlugins: [remarkGfm],
			components: {
				img: ({ src, alt, ...props }) => {
					if (src && isVideoUrl(src)) {
						const yt = getYouTubeEmbedUrl(src);
						if (yt) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: yt,
								title: alt || "YouTube video player",
								className: "h-full w-full border-0",
								allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
								allowFullScreen: true
							})
						});
						const vimeo = getVimeoEmbedUrl(src);
						if (vimeo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: vimeo,
								title: alt || "Vimeo video player",
								className: "h-full w-full border-0",
								allow: "autoplay; fullscreen; picture-in-picture",
								allowFullScreen: true
							})
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-6 w-full overflow-hidden rounded-2xl border border-border bg-black shadow-soft",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src,
								controls: true,
								playsInline: true,
								className: "max-h-[540px] w-full rounded-2xl",
								children: "Your browser does not support the video tag."
							}), alt && alt !== "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-2 text-center text-xs text-muted-foreground",
								children: alt
							}) : null]
						});
					}
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src,
						alt: alt ?? "",
						className: "my-6 max-h-[500px] w-full rounded-2xl object-cover",
						loading: "lazy",
						...props
					});
				},
				a: ({ href, children, ...props }) => {
					if (href && isVideoUrl(href) && typeof children === "string" && (children.startsWith("http") || children.toLowerCase() === "video")) {
						const yt = getYouTubeEmbedUrl(href);
						if (yt) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: yt,
								title: "YouTube video player",
								className: "h-full w-full border-0",
								allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
								allowFullScreen: true
							})
						});
						const vimeo = getVimeoEmbedUrl(href);
						if (vimeo) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: vimeo,
								title: "Vimeo video player",
								className: "h-full w-full border-0",
								allow: "autoplay; fullscreen; picture-in-picture",
								allowFullScreen: true
							})
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "my-6 w-full overflow-hidden rounded-2xl border border-border bg-black shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: href,
								controls: true,
								playsInline: true,
								className: "max-h-[540px] w-full rounded-2xl",
								children: "Your browser does not support the video tag."
							})
						});
					}
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href,
						target: "_blank",
						rel: "noopener noreferrer",
						...props,
						children
					});
				}
			},
			children: content
		})
	});
}
//#endregion
export { Markdown as t };
