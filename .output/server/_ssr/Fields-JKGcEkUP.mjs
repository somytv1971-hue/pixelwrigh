import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { a as readingTime, s as uploadMedia } from "./content-BKHdZrJ1.mjs";
import { A as Italic, B as Code, C as LoaderCircle, D as Link2, N as Image, P as Heading, R as Eye, T as ListOrdered, U as ChevronDown, _ as Redo, a as Unlink, b as Minus, d as TextAlignCenter, i as Upload, l as TextAlignStart, m as Strikethrough, n as Video, o as Undo, p as Table, q as Bold, s as Underline, t as X, u as TextAlignEnd, v as Quote, w as List } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Markdown } from "./Markdown-bHOkhEuy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Fields-JKGcEkUP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Converts initial Markdown content to HTML so older posts can be rendered visually
*/
function markdownToHtml(md) {
	if (!md) return "<p><br></p>";
	if (/<(p|h1|h2|h3|h4|h5|h6|div|video|iframe|blockquote|ul|ol|table|strong|em|img|hr)\b[^>]*>/i.test(md)) return md;
	return md.replace(/^######\s+(.*)$/gim, "<h6>$1</h6>").replace(/^#####\s+(.*)$/gim, "<h5>$1</h5>").replace(/^####\s+(.*)$/gim, "<h4>$1</h4>").replace(/^###\s+(.*)$/gim, "<h3>$1</h3>").replace(/^##\s+(.*)$/gim, "<h2>$1</h2>").replace(/^#\s+(.*)$/gim, "<h1>$1</h1>").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/__(.*?)__/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>").replace(/_(.*?)_/g, "<em>$1</em>").replace(/~~(.*?)~~/g, "<del>$1</del>").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/!\[(.*?)\]\((.*?)\)/g, (match, alt, url) => {
		if (url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com")) {
			let embed = url;
			if (url.includes("youtu.be")) embed = `https://www.youtube.com/embed/${url.split("youtu.be/")[1]?.split("?")[0]}`;
			else if (url.includes("youtube.com/watch")) embed = `https://www.youtube.com/embed/${new URL(url).searchParams.get("v")}`;
			return `<div class="my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft"><iframe src="${embed}" class="h-full w-full border-0" allowfullscreen></iframe></div>`;
		}
		if (url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov")) return `<video controls playsinline src="${url}" class="my-6 max-h-[540px] w-full rounded-2xl shadow-soft"></video>`;
		return `<img src="${url}" alt="${alt || ""}" class="my-6 max-h-[500px] w-full rounded-2xl object-cover shadow-soft" />`;
	}).replace(/\[(.*?)\]\((.*?)\)/g, "<a href=\"$2\" target=\"_blank\" rel=\"noopener noreferrer\">$1</a>").replace(/^\>\s+(.*)$/gim, "<blockquote>$1</blockquote>").replace(/^---$/gim, "<hr>").split(/\n{2,}/).map((block) => {
		const trimmed = block.trim();
		if (!trimmed) return "";
		if (/^<(h1|h2|h3|h4|h5|h6|blockquote|ul|ol|hr|div|video|img)/i.test(trimmed)) return trimmed;
		return `<p>${trimmed.replace(/\n/g, "<br>")}</p>`;
	}).join("") || "<p><br></p>";
}
function MarkdownEditor({ value, onChange }) {
	const editorRef = (0, import_react.useRef)(null);
	const videoFileRef = (0, import_react.useRef)(null);
	const imageFileRef = (0, import_react.useRef)(null);
	const [mode, setMode] = (0, import_react.useState)("visual");
	const [headingOpen, setHeadingOpen] = (0, import_react.useState)(false);
	const [videoModalOpen, setVideoModalOpen] = (0, import_react.useState)(false);
	const [imageModalOpen, setImageModalOpen] = (0, import_react.useState)(false);
	const [linkModalOpen, setLinkModalOpen] = (0, import_react.useState)(false);
	const [videoTab, setVideoTab] = (0, import_react.useState)("url");
	const [videoUrl, setVideoUrl] = (0, import_react.useState)("");
	const [videoTitle, setVideoTitle] = (0, import_react.useState)("");
	const [uploadingVideo, setUploadingVideo] = (0, import_react.useState)(false);
	const [imageTab, setImageTab] = (0, import_react.useState)("upload");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [imageAlt, setImageAlt] = (0, import_react.useState)("");
	const [uploadingImage, setUploadingImage] = (0, import_react.useState)(false);
	const [linkText, setLinkText] = (0, import_react.useState)("");
	const [linkHref, setLinkHref] = (0, import_react.useState)("https://");
	const [savedRange, setSavedRange] = (0, import_react.useState)(null);
	const saveCurrentRange = () => {
		const sel = window.getSelection();
		if (sel && sel.rangeCount > 0) setSavedRange(sel.getRangeAt(0));
	};
	const restoreRange = () => {
		if (savedRange) {
			const sel = window.getSelection();
			if (sel) {
				sel.removeAllRanges();
				sel.addRange(savedRange);
			}
		}
	};
	(0, import_react.useEffect)(() => {
		if (!editorRef.current) return;
		const currentHtml = editorRef.current.innerHTML;
		const formattedHtml = markdownToHtml(value);
		if (currentHtml !== formattedHtml && !editorRef.current.contains(document.activeElement)) editorRef.current.innerHTML = formattedHtml;
	}, [value, mode]);
	(0, import_react.useEffect)(() => {
		const handleClickOutside = () => setHeadingOpen(false);
		window.addEventListener("click", handleClickOutside);
		return () => window.removeEventListener("click", handleClickOutside);
	}, []);
	const handleEditorInput = () => {
		if (!editorRef.current) return;
		const html = editorRef.current.innerHTML;
		onChange(html);
	};
	/**
	* Execute standard browser rich text commands
	*/
	const exec = (command, arg) => {
		editorRef.current?.focus();
		document.execCommand(command, false, arg);
		handleEditorInput();
	};
	/**
	* Apply Heading Level (H1 - H6 or Paragraph)
	*/
	const applyHeading = (level) => {
		setHeadingOpen(false);
		editorRef.current?.focus();
		const tag = level === 0 ? "p" : `h${level}`;
		document.execCommand("formatBlock", false, `<${tag}>`);
		handleEditorInput();
	};
	/**
	* Apply inline code block to selection
	*/
	const applyInlineCode = () => {
		editorRef.current?.focus();
		const sel = window.getSelection();
		if (!sel || sel.rangeCount === 0) return;
		const text = sel.toString() || "code";
		document.execCommand("insertHTML", false, `<code>${text}</code>`);
		handleEditorInput();
	};
	/**
	* Open Link Modal
	*/
	const openLink = () => {
		saveCurrentRange();
		const sel = window.getSelection();
		const selected = sel ? sel.toString() : "";
		setLinkText(selected || "link text");
		setLinkModalOpen(true);
	};
	const confirmLink = () => {
		restoreRange();
		editorRef.current?.focus();
		const text = linkText.trim() || "link";
		const href = linkHref.trim() || "https://";
		document.execCommand("insertHTML", false, `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`);
		handleEditorInput();
		setLinkModalOpen(false);
		setLinkHref("https://");
		setLinkText("");
	};
	const removeLink = () => {
		exec("unlink");
	};
	/**
	* Insert Video (URL or File)
	*/
	const openVideo = () => {
		saveCurrentRange();
		setVideoModalOpen(true);
	};
	const insertVideoUrl = () => {
		if (!videoUrl.trim()) {
			toast.error("Please enter a video URL");
			return;
		}
		restoreRange();
		editorRef.current?.focus();
		const url = videoUrl.trim();
		let embedHtml = "";
		if (url.includes("youtube.com") || url.includes("youtu.be")) {
			let yt = url;
			if (url.includes("youtu.be")) yt = `https://www.youtube.com/embed/${url.split("youtu.be/")[1]?.split("?")[0]}`;
			else if (url.includes("youtube.com/watch")) try {
				yt = `https://www.youtube.com/embed/${new URL(url).searchParams.get("v")}`;
			} catch {
				yt = url;
			}
			embedHtml = `<div class="my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft"><iframe src="${yt}" class="h-full w-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p><br></p>`;
		} else if (url.includes("vimeo.com")) {
			const match = url.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|video\/|)(\d+)(?:$|\/|\?)/);
			embedHtml = `<div class="my-6 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-ink shadow-soft"><iframe src="${match?.[3] ? `https://player.vimeo.com/video/${match[3]}` : url}" class="h-full w-full border-0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div><p><br></p>`;
		} else embedHtml = `<div class="my-6 w-full overflow-hidden rounded-2xl border border-border bg-black shadow-soft"><video controls playsinline src="${url}" class="max-h-[540px] w-full rounded-2xl"></video></div><p><br></p>`;
		document.execCommand("insertHTML", false, embedHtml);
		handleEditorInput();
		setVideoModalOpen(false);
		setVideoUrl("");
		setVideoTitle("");
		toast.success("Video inserted");
	};
	const handleVideoUpload = async (file) => {
		setUploadingVideo(true);
		try {
			const url = await uploadMedia(file);
			restoreRange();
			editorRef.current?.focus();
			const embedHtml = `<div class="my-6 w-full overflow-hidden rounded-2xl border border-border bg-black shadow-soft"><video controls playsinline src="${url}" class="max-h-[540px] w-full rounded-2xl"></video></div><p><br></p>`;
			document.execCommand("insertHTML", false, embedHtml);
			handleEditorInput();
			setVideoModalOpen(false);
			toast.success("Video uploaded and inserted!");
		} catch (err) {
			toast.error(err?.message || "Failed to upload video file");
		} finally {
			setUploadingVideo(false);
		}
	};
	/**
	* Insert Image (URL or File)
	*/
	const openImage = () => {
		saveCurrentRange();
		setImageModalOpen(true);
	};
	const insertImageUrl = () => {
		if (!imageUrl.trim()) {
			toast.error("Please enter an image URL");
			return;
		}
		restoreRange();
		editorRef.current?.focus();
		const alt = imageAlt.trim() || "";
		const html = `<img src="${imageUrl.trim()}" alt="${alt}" class="my-6 max-h-[500px] w-full rounded-2xl object-cover shadow-soft" /><p><br></p>`;
		document.execCommand("insertHTML", false, html);
		handleEditorInput();
		setImageModalOpen(false);
		setImageUrl("");
		setImageAlt("");
		toast.success("Image inserted");
	};
	const handleImageUpload = async (file) => {
		setUploadingImage(true);
		try {
			const url = await uploadMedia(file);
			restoreRange();
			editorRef.current?.focus();
			const html = `<img src="${url}" alt="${file.name.replace(/\.[^.]+$/, "")}" class="my-6 max-h-[500px] w-full rounded-2xl object-cover shadow-soft" /><p><br></p>`;
			document.execCommand("insertHTML", false, html);
			handleEditorInput();
			setImageModalOpen(false);
			toast.success("Image uploaded and inserted!");
		} catch (err) {
			toast.error(err?.message || "Failed to upload image file");
		} finally {
			setUploadingImage(false);
		}
	};
	/**
	* Insert Table
	*/
	const insertTable = () => {
		editorRef.current?.focus();
		document.execCommand("insertHTML", false, `
      <table class="my-6 w-full border-collapse">
        <thead>
          <tr class="border-b border-border bg-secondary/40 font-semibold">
            <th class="p-3 border border-border">Header 1</th>
            <th class="p-3 border border-border">Header 2</th>
            <th class="p-3 border border-border">Header 3</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-3 border border-border">Row 1, Cell 1</td>
            <td class="p-3 border border-border">Row 1, Cell 2</td>
            <td class="p-3 border border-border">Row 1, Cell 3</td>
          </tr>
          <tr>
            <td class="p-3 border border-border">Row 2, Cell 1</td>
            <td class="p-3 border border-border">Row 2, Cell 2</td>
            <td class="p-3 border border-border">Row 2, Cell 3</td>
          </tr>
        </tbody>
      </table>
      <p><br></p>
    `);
		handleEditorInput();
	};
	const textContent = editorRef.current?.innerText || value.replace(/<[^>]+>/g, "");
	const words = textContent.trim().split(/\s+/).filter(Boolean).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative rounded-2xl border border-border bg-background shadow-soft",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1 border-b border-border bg-secondary/30 p-2 backdrop-blur-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Undo (Ctrl+Z)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("undo"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Redo (Ctrl+Y)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("redo"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							title: "Headings (H1 - H6)",
							onMouseDown: (e) => e.preventDefault(),
							onClick: (e) => {
								e.stopPropagation();
								setHeadingOpen((o) => !o);
							},
							className: `flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors ${headingOpen ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, { className: "h-4 w-4 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Heading" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3 w-3 opacity-60" })
							]
						}), headingOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute left-0 top-full z-50 mt-1.5 w-48 rounded-xl border border-border bg-popover p-1.5 shadow-xl",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => applyHeading(0),
									className: "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Paragraph" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-muted-foreground",
										children: "Normal"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 border-t border-border/60" }),
								[
									{
										level: 1,
										label: "Heading 1",
										tag: "H1",
										style: "text-base font-bold"
									},
									{
										level: 2,
										label: "Heading 2",
										tag: "H2",
										style: "text-sm font-semibold"
									},
									{
										level: 3,
										label: "Heading 3",
										tag: "H3",
										style: "text-xs font-semibold"
									},
									{
										level: 4,
										label: "Heading 4",
										tag: "H4",
										style: "text-xs font-medium"
									},
									{
										level: 5,
										label: "Heading 5",
										tag: "H5",
										style: "text-[11px] font-medium"
									},
									{
										level: 6,
										label: "Heading 6",
										tag: "H6",
										style: "text-[11px] font-normal"
									}
								].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onMouseDown: (e) => e.preventDefault(),
									onClick: () => applyHeading(h.level),
									className: "flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left transition-colors hover:bg-secondary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `${h.style} text-foreground`,
										children: h.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-secondary/80 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-muted-foreground",
										children: h.tag
									})]
								}, h.level))
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Bold (Ctrl+B)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("bold"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bold, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Italic (Ctrl+I)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("italic"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Italic, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Underline (Ctrl+U)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("underline"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Underline, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Strikethrough",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("strikeThrough"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strikethrough, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Inline Code",
						onMouseDown: (e) => e.preventDefault(),
						onClick: applyInlineCode,
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Align Left",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("justifyLeft"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAlignStart, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Align Center",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("justifyCenter"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAlignCenter, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Align Right",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("justifyRight"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAlignEnd, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Bullet List",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("insertUnorderedList"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Numbered List",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("insertOrderedList"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Blockquote",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("formatBlock", "<blockquote>"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Insert Link",
						onMouseDown: (e) => e.preventDefault(),
						onClick: openLink,
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Remove Link",
						onMouseDown: (e) => e.preventDefault(),
						onClick: removeLink,
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unlink, { className: "h-3.5 w-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						title: "Insert Image (Upload or URL)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: openImage,
						className: "flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Image" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						title: "Insert Video (Upload or YouTube/Vimeo/URL)",
						onMouseDown: (e) => e.preventDefault(),
						onClick: openVideo,
						className: "flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-4 w-4 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Video" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-5 w-px bg-border" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Horizontal Rule / Divider",
						onMouseDown: (e) => e.preventDefault(),
						onClick: () => exec("insertHorizontalRule"),
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						title: "Insert Table",
						onMouseDown: (e) => e.preventDefault(),
						onClick: insertTable,
						className: "grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center rounded-lg bg-secondary/60 p-0.5 text-xs font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMode("visual"),
								className: `rounded-md px-2.5 py-1 transition-all ${mode === "visual" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: "Visual"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMode("code"),
								className: `rounded-md px-2.5 py-1 transition-all ${mode === "code" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: "HTML / Code"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMode("preview"),
								className: `flex items-center gap-1 rounded-md px-2.5 py-1 transition-all ${mode === "preview" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview" })]
							})
						]
					})
				]
			}),
			mode === "visual" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: editorRef,
				contentEditable: true,
				suppressContentEditableWarning: true,
				onInput: handleEditorInput,
				className: "prose-agency min-h-[460px] p-6 lg:p-8 outline-none focus:ring-0 text-foreground",
				style: { minHeight: "460px" }
			}),
			mode === "code" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value,
				onChange: (e) => onChange(e.target.value),
				rows: 22,
				placeholder: "Raw HTML content...",
				className: "w-full resize-y bg-transparent p-6 font-mono text-xs leading-relaxed text-foreground outline-none"
			}),
			mode === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-[460px] p-6 lg:p-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { content: value || "<p><em>Nothing to preview yet. Start typing in Visual mode!</em></p>" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-t border-border bg-secondary/10 px-5 py-3 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [words, " words"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [value.length, " characters"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [readingTime(textContent), " min read"] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] text-muted-foreground/70",
					children: "WordPress-style Visual Editor · Real-time styling & media embeds"
				})]
			}),
			videoModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200",
				onClick: () => setVideoModalOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-border bg-popover p-6 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-4 border-b border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-5 w-5 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-semibold text-foreground",
									children: "Insert Video"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setVideoModalOpen(false),
								className: "rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex rounded-xl bg-secondary/50 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setVideoTab("url"),
								className: `flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${videoTab === "url" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`,
								children: "Video Link (YouTube / Vimeo / MP4)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setVideoTab("upload"),
								className: `flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${videoTab === "upload" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`,
								children: "Upload Video File"
							})]
						}),
						videoTab === "url" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-medium text-muted-foreground",
										children: "Video URL"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										placeholder: "https://www.youtube.com/watch?v=... or .mp4 URL",
										value: videoUrl,
										onChange: (e) => setVideoUrl(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary",
										autoFocus: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-muted-foreground",
										children: "Accepts YouTube, Vimeo, or direct MP4/WebM video links."
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-muted-foreground",
									children: "Caption / Title (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "e.g. Product Demo Preview",
									value: videoTitle,
									onChange: (e) => setVideoTitle(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setVideoModalOpen(false),
										className: "rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: insertVideoUrl,
										className: "bg-ink rounded-full px-5 py-2 text-xs font-semibold text-ink-foreground hover:opacity-90",
										children: "Insert Video"
									})]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => videoFileRef.current?.click(),
								className: "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-secondary/20 p-8 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/40",
								children: uploadingVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-foreground",
										children: "Uploading video to media storage..."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-12 w-12 place-items-center rounded-full bg-rose-500/10 text-rose-500 mb-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-foreground",
										children: "Click to upload video file"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: "MP4, WebM, MOV or OGG formats"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: videoFileRef,
								type: "file",
								accept: "video/mp4,video/webm,video/ogg,video/quicktime",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									if (file) handleVideoUpload(file);
									e.target.value = "";
								}
							})]
						})
					]
				})
			}),
			imageModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200",
				onClick: () => setImageModalOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-border bg-popover p-6 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-4 border-b border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-5 w-5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-semibold text-foreground",
									children: "Insert Image"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setImageModalOpen(false),
								className: "rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex rounded-xl bg-secondary/50 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setImageTab("upload"),
								className: `flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${imageTab === "upload" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`,
								children: "Upload Image File"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setImageTab("url"),
								className: `flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${imageTab === "url" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`,
								children: "Image URL"
							})]
						}),
						imageTab === "upload" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => imageFileRef.current?.click(),
								className: "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-secondary/20 p-8 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/40",
								children: uploadingImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-foreground",
										children: "Uploading image..."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500 mb-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-foreground",
										children: "Click to upload image"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: "PNG, JPG, WebP, SVG or GIF"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: imageFileRef,
								type: "file",
								accept: "image/*",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									if (file) handleImageUpload(file);
									e.target.value = "";
								}
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-muted-foreground",
									children: "Image URL"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									placeholder: "https://example.com/photo.jpg",
									value: imageUrl,
									onChange: (e) => setImageUrl(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary",
									autoFocus: true
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-muted-foreground",
									children: "Alt Text / Caption"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "Image description",
									value: imageAlt,
									onChange: (e) => setImageAlt(e.target.value),
									className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setImageModalOpen(false),
										className: "rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: insertImageUrl,
										className: "bg-ink rounded-full px-5 py-2 text-xs font-semibold text-ink-foreground hover:opacity-90",
										children: "Insert Image"
									})]
								})
							]
						})
					]
				})
			}),
			linkModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200",
				onClick: () => setLinkModalOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-border bg-popover p-6 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-4 border-b border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-semibold text-foreground",
								children: "Insert Link"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLinkModalOpen(false),
							className: "rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-muted-foreground",
								children: "Display Text"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Link text",
								value: linkText,
								onChange: (e) => setLinkText(e.target.value),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-muted-foreground",
								children: "URL Link"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "url",
								placeholder: "https://example.com",
								value: linkHref,
								onChange: (e) => setLinkHref(e.target.value),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary",
								autoFocus: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLinkModalOpen(false),
									className: "rounded-full border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: confirmLink,
									className: "bg-ink rounded-full px-5 py-2 text-xs font-semibold text-ink-foreground hover:opacity-90",
									children: "Insert Link"
								})]
							})
						]
					})]
				})
			})
		]
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-xs text-muted-foreground",
				children: hint
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children
			})
		]
	});
}
var inputClass = "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary";
function CoverPicker({ value, onChange }) {
	const fileRef = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const upload = async (file) => {
		setBusy(true);
		try {
			onChange(await uploadMedia(file));
		} catch {
			toast.error("Upload failed");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative aspect-[16/9] overflow-hidden rounded-2xl border border-dashed border-border bg-secondary/50",
		children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: value,
			alt: "Cover",
			className: "h-full w-full object-cover"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(null),
			className: "bg-ink absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-ink-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => fileRef.current?.click(),
			className: "grid h-full w-full place-items-center text-sm text-muted-foreground",
			children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-4 w-4" }), " Upload cover image"]
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		ref: fileRef,
		type: "file",
		accept: "image/*",
		className: "hidden",
		onChange: (e) => {
			const file = e.target.files?.[0];
			if (file) upload(file);
			e.target.value = "";
		}
	})] });
}
function TagInput({ value, onChange }) {
	const [draft, setDraft] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border bg-background p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: value.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium",
				children: [t, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onChange(value.filter((x) => x !== t)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
				})]
			}, t))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: draft,
			onChange: (e) => setDraft(e.target.value),
			onKeyDown: (e) => {
				if (e.key === "Enter" || e.key === ",") {
					e.preventDefault();
					const t = draft.trim();
					if (t && !value.includes(t)) onChange([...value, t]);
					setDraft("");
				}
			},
			placeholder: "Type a tag and press Enter",
			className: "mt-2 w-full bg-transparent text-sm outline-none"
		})]
	});
}
//#endregion
export { inputClass as a, TagInput as i, Field as n, MarkdownEditor as r, CoverPicker as t };
