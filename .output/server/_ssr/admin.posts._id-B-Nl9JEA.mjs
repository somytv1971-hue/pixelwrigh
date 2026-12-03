import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { a as readingTime, o as slugify } from "./content-BKHdZrJ1.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { C as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Route$5 } from "./router-D4MNagV5.mjs";
import { a as inputClass, i as TagInput, n as Field, r as MarkdownEditor, t as CoverPicker } from "./Fields-1lCTpmtK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.posts._id-B-Nl9JEA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"Design Cases",
	"Design Tips",
	"Development",
	"Automation",
	"Studio News"
];
var empty = {
	title: "",
	slug: "",
	excerpt: "",
	category: categories[0],
	content: "",
	cover_url: null,
	tags: [],
	status: "draft",
	seo_title: "",
	seo_description: ""
};
function PostEditor() {
	const { id } = Route$5.useParams();
	const isNew = id === "new";
	const navigate = useNavigate();
	const qc = useQueryClient();
	const [form, setForm] = (0, import_react.useState)(empty);
	const [slugLocked, setSlugLocked] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const { data: post } = useQuery({
		queryKey: [
			"admin",
			"post",
			id
		],
		enabled: !isNew,
		queryFn: async () => {
			const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	(0, import_react.useEffect)(() => {
		if (!post) return;
		setSlugLocked(true);
		setForm({
			title: post.title,
			slug: post.slug,
			excerpt: post.excerpt ?? "",
			category: post.category,
			content: post.content,
			cover_url: post.cover_url,
			tags: post.tags ?? [],
			status: post.status === "published" ? "published" : "draft",
			seo_title: post.seo_title ?? "",
			seo_description: post.seo_description ?? ""
		});
	}, [post]);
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
		const { data: userData } = await supabase.auth.getUser();
		const payload = {
			title: form.title.trim(),
			slug: form.slug.trim() || slugify(form.title),
			excerpt: form.excerpt.trim() || null,
			category: form.category,
			content: form.content,
			cover_url: form.cover_url,
			tags: form.tags,
			status,
			read_minutes: readingTime(form.content),
			seo_title: form.seo_title.trim() || null,
			seo_description: form.seo_description.trim() || null,
			published_at: status === "published" ? post?.published_at ?? (/* @__PURE__ */ new Date()).toISOString() : null,
			author_id: userData.user?.id ?? null
		};
		const res = isNew ? await supabase.from("posts").insert(payload).select("id").single() : await supabase.from("posts").update(payload).eq("id", id).select("id").single();
		setSaving(false);
		if (res.error) {
			toast.error(res.error.message);
			return;
		}
		toast.success(status === "published" ? "Post published" : "Draft saved");
		qc.invalidateQueries({ queryKey: ["admin", "posts"] });
		qc.invalidateQueries({ queryKey: ["posts"] });
		if (isNew) navigate({
			to: "/admin/posts/$id",
			params: { id: res.data.id }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "display-xl min-w-0 truncate text-3xl sm:text-4xl",
			children: isNew ? "New post" : "Edit post"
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
				placeholder: "Post title",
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
					label: "Slug",
					hint: "Used in the article URL.",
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
					label: "Category",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: form.category,
						onChange: (e) => set("category", e.target.value),
						className: inputClass,
						children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c,
							children: c
						}, c))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Excerpt",
					hint: "Shown on cards and in search results.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: form.excerpt,
						onChange: (e) => set("excerpt", e.target.value),
						rows: 3,
						className: `${inputClass} resize-none`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Tags",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TagInput, {
						value: form.tags,
						onChange: (t) => set("tags", t)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "SEO title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: form.seo_title,
						onChange: (e) => set("seo_title", e.target.value),
						className: inputClass
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "SEO description",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: form.seo_description,
						onChange: (e) => set("seo_description", e.target.value),
						rows: 3,
						className: `${inputClass} resize-none`
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Status: ",
						form.status,
						" · ",
						readingTime(form.content),
						" min read"
					]
				})
			]
		})]
	})] });
}
//#endregion
export { PostEditor as component };
