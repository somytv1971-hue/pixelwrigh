import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { l as services } from "./registry-C4RDx9Jd.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { o as slugify } from "./content-BKHdZrJ1.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Route$3 } from "./router-D4MNagV5.mjs";
import { a as inputClass, i as TagInput, n as Field, r as MarkdownEditor, t as CoverPicker } from "./Fields-1lCTpmtK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.projects._id-CCJQdIjv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	title: "",
	slug: "",
	summary: "",
	client: "",
	year: String((/* @__PURE__ */ new Date()).getFullYear()),
	service_slug: services[0].slug,
	live_url: "",
	content: "",
	cover_url: null,
	tags: [],
	featured: false,
	sort_order: "0",
	status: "published"
};
function ProjectEditor() {
	const { id } = Route$3.useParams();
	const isNew = id === "new";
	const navigate = useNavigate();
	const qc = useQueryClient();
	const [form, setForm] = (0, import_react.useState)(empty);
	const [slugLocked, setSlugLocked] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const { data: project } = useQuery({
		queryKey: [
			"admin",
			"project",
			id
		],
		enabled: !isNew,
		queryFn: async () => {
			const { data, error } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	(0, import_react.useEffect)(() => {
		if (!project) return;
		setSlugLocked(true);
		setForm({
			title: project.title,
			slug: project.slug,
			summary: project.summary ?? "",
			client: project.client ?? "",
			year: project.year ? String(project.year) : "",
			service_slug: project.service_slug,
			live_url: project.live_url ?? "",
			content: project.content,
			cover_url: project.cover_url,
			tags: project.tags ?? [],
			featured: project.featured,
			sort_order: String(project.sort_order),
			status: project.status === "published" ? "published" : "draft"
		});
	}, [project]);
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	const save = async (status) => {
		if (!form.title.trim()) {
			toast.error("A title is required.");
			return;
		}
		setSaving(true);
		const payload = {
			title: form.title.trim(),
			slug: form.slug.trim() || slugify(form.title),
			summary: form.summary.trim() || null,
			client: form.client.trim() || null,
			year: form.year ? Number(form.year) : null,
			service_slug: form.service_slug,
			live_url: form.live_url.trim() || null,
			content: form.content,
			cover_url: form.cover_url,
			tags: form.tags,
			featured: form.featured,
			sort_order: Number(form.sort_order) || 0,
			status
		};
		const res = isNew ? await supabase.from("projects").insert(payload).select("id").single() : await supabase.from("projects").update(payload).eq("id", id).select("id").single();
		setSaving(false);
		if (res.error) {
			toast.error(res.error.message);
			return;
		}
		toast.success(status === "published" ? "Project published" : "Draft saved");
		qc.invalidateQueries({ queryKey: ["admin", "projects"] });
		qc.invalidateQueries({ queryKey: ["projects"] });
		if (isNew) navigate({
			to: "/admin/projects/$id",
			params: { id: res.data.id }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "display-xl min-w-0 truncate text-3xl sm:text-4xl",
			children: isNew ? "New project" : "Edit project"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void save("draft"),
				disabled: saving,
				className: "rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold disabled:opacity-60",
				children: "Save draft"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void save("published"),
				disabled: saving,
				className: "bg-ink flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground disabled:opacity-60",
				children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : null, "Publish"]
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: form.title,
				onChange: (e) => {
					set("title", e.target.value);
					if (!slugLocked) set("slug", slugify(e.target.value));
				},
				placeholder: "Project title",
				className: "font-display w-full bg-transparent text-3xl font-bold outline-none placeholder:text-muted-foreground/50"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownEditor, {
				value: form.content,
				onChange: (v) => set("content", v)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Cover image",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoverPicker, {
						value: form.cover_url,
						onChange: (url) => set("cover_url", url)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Service",
					hint: "Decides which service page shows this project.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: form.service_slug,
						onChange: (e) => set("service_slug", e.target.value),
						className: inputClass,
						children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s.slug,
							children: s.name
						}, s.slug))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Summary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: form.summary,
						onChange: (e) => set("summary", e.target.value),
						rows: 3,
						className: `${inputClass} resize-none`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Slug",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: form.slug,
						onChange: (e) => {
							setSlugLocked(true);
							set("slug", slugify(e.target.value));
						},
						className: inputClass
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Client",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: form.client,
						onChange: (e) => set("client", e.target.value),
						className: inputClass
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Year",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: form.year,
							onChange: (e) => set("year", e.target.value),
							className: inputClass
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Order",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: form.sort_order,
							onChange: (e) => set("sort_order", e.target.value),
							className: inputClass
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Live URL",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: form.live_url,
						onChange: (e) => set("live_url", e.target.value),
						placeholder: "https://",
						className: inputClass
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tags",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TagInput, {
						value: form.tags,
						onChange: (t) => set("tags", t)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-3 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: form.featured,
						onChange: (e) => set("featured", e.target.checked),
						className: "h-4 w-4"
					}), "Feature on homepage"]
				})
			]
		})]
	})] });
}
//#endregion
export { ProjectEditor as component };
