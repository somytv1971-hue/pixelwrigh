import { n as require_jsx_runtime } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useQueryClient, t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as Trash2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.projects.index-865Ce1tC.js
var import_jsx_runtime = require_jsx_runtime();
function AdminProjects() {
	const qc = useQueryClient();
	const { data: projects = [] } = useQuery({
		queryKey: ["admin", "projects"],
		queryFn: async () => {
			const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const remove = async (id) => {
		if (!window.confirm("Delete this project?")) return;
		const { error } = await supabase.from("projects").delete().eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Project deleted");
		qc.invalidateQueries({ queryKey: ["admin", "projects"] });
		qc.invalidateQueries({ queryKey: ["projects"] });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "display-xl min-w-0 text-3xl sm:text-4xl",
			children: "Projects"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/admin/projects/$id",
			params: { id: "new" },
			className: "bg-ink shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground",
			children: "New project"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 space-y-3",
		children: [projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-background p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary",
					children: p.cover_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p.cover_url,
						alt: "",
						className: "h-full w-full object-cover"
					}) : null
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/projects/$id",
						params: { id: p.id },
						className: "truncate font-semibold hover:text-primary",
						children: p.title || "Untitled"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							p.service_slug,
							" · ",
							p.status
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void remove(p.id),
					className: "grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
				})
			]
		}, p.id)), projects.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground",
			children: "No projects yet."
		})]
	})] });
}
//#endregion
export { AdminProjects as component };
