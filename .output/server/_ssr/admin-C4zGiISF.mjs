import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { b as Link, g as Outlet, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as FolderKanban, G as ChartColumn, I as FileText, M as Inbox, O as LayoutDashboard, S as LogOut } from "../_libs/lucide-react.mjs";
import { m as Logo } from "./router-D4MNagV5.mjs";
import { t as useAuth } from "./useAuth-JMp0HMzu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-C4zGiISF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		to: "/admin",
		label: "Dashboard",
		icon: LayoutDashboard,
		exact: true
	},
	{
		to: "/admin/analytics",
		label: "Analytics",
		icon: ChartColumn,
		exact: false
	},
	{
		to: "/admin/posts",
		label: "Blog posts",
		icon: FileText,
		exact: false
	},
	{
		to: "/admin/projects",
		label: "Projects",
		icon: FolderKanban,
		exact: false
	},
	{
		to: "/admin/leads",
		label: "Leads",
		icon: Inbox,
		exact: false
	}
];
function AdminLayout() {
	const { session, isAdmin, loading } = useAuth();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!loading && !session) navigate({ to: "/auth" });
	}, [
		loading,
		session,
		navigate
	]);
	if (loading || !session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center text-sm text-muted-foreground",
		children: "Loading studio…"
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center px-5 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "display-xl text-3xl",
				children: "No studio access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-sm text-sm text-muted-foreground",
				children: "This account doesn't have the admin role. Ask an existing admin to grant access."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void supabase.auth.signOut(),
				className: "bg-ink mt-6 rounded-full px-6 py-3 text-sm font-semibold text-ink-foreground",
				children: "Sign out"
			})
		] })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-secondary/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 lg:flex-row lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "lg:w-60 lg:shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mt-8 flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible",
					children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						activeOptions: { exact: item.exact },
						activeProps: { className: "bg-ink text-ink-foreground" },
						inactiveProps: { className: "hover:bg-background" },
						className: "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), item.label]
					}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void supabase.auth.signOut(),
						className: "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-background",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Sign out"]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			})]
		})
	});
}
//#endregion
export { AdminLayout as component };
