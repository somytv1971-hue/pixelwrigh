import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { i as formatDate } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { G as ChartColumn, M as Inbox } from "../_libs/lucide-react.mjs";
import { i as saveLeadStatus, r as getStoredLeadStatuses } from "./analytics-C52Wu6d4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.leads-FPlHEFNc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_CONFIG = {
	new: {
		label: "New",
		bg: "bg-blue-500/10",
		text: "text-blue-500 dark:text-blue-400",
		border: "border-blue-500/20"
	},
	contacted: {
		label: "Contacted",
		bg: "bg-amber-500/10",
		text: "text-amber-500 dark:text-amber-400",
		border: "border-amber-500/20"
	},
	proposal: {
		label: "Proposal Sent",
		bg: "bg-purple-500/10",
		text: "text-purple-500 dark:text-purple-400",
		border: "border-purple-500/20"
	},
	converted: {
		label: "Converted / Won",
		bg: "bg-emerald-500/10",
		text: "text-emerald-500 dark:text-emerald-400",
		border: "border-emerald-500/20"
	},
	closed: {
		label: "Closed / Lost",
		bg: "bg-muted",
		text: "text-muted-foreground",
		border: "border-border"
	}
};
function AdminLeads() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [leadStatuses, setLeadStatuses] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		setLeadStatuses(getStoredLeadStatuses());
		const handleUpdate = () => setLeadStatuses(getStoredLeadStatuses());
		window.addEventListener("lead-status-updated", handleUpdate);
		return () => window.removeEventListener("lead-status-updated", handleUpdate);
	}, []);
	const { data: leads = [] } = useQuery({
		queryKey: ["admin", "leads"],
		queryFn: async () => {
			const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const handleStatusChange = (leadId, newStatus) => {
		saveLeadStatus(leadId, newStatus);
		setLeadStatuses((prev) => ({
			...prev,
			[leadId]: newStatus
		}));
	};
	const filteredLeads = (0, import_react.useMemo)(() => {
		if (filter === "all") return leads;
		return leads.filter((l) => (leadStatuses[l.id] || "new") === filter);
	}, [
		leads,
		filter,
		leadStatuses
	]);
	const stats = (0, import_react.useMemo)(() => {
		const counts = {
			all: leads.length,
			new: 0,
			contacted: 0,
			converted: 0
		};
		leads.forEach((l) => {
			const s = leadStatuses[l.id] || "new";
			if (s === "new") counts.new++;
			if (s === "contacted" || s === "proposal") counts.contacted++;
			if (s === "converted") counts.converted++;
		});
		return counts;
	}, [leads, leadStatuses]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-3xl sm:text-4xl",
					children: "Client Enquiries"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Manage incoming project requests and track conversion progress."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/admin/analytics",
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold shadow-xs hover:bg-secondary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4 text-primary" }), " View Conversion Analytics"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 border-b border-border pb-4",
				children: [
					{
						id: "all",
						label: `All (${stats.all})`
					},
					{
						id: "new",
						label: `New (${stats.new})`
					},
					{
						id: "contacted",
						label: `In Progress (${stats.contacted})`
					},
					{
						id: "converted",
						label: `Won / Converted (${stats.converted})`
					}
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(tab.id),
					className: `rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${filter === tab.id ? "bg-ink text-ink-foreground shadow-xs" : "bg-secondary/60 text-muted-foreground hover:text-foreground"}`,
					children: tab.label
				}, tab.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [filteredLeads.map((l) => {
					const currentStatus = leadStatuses[l.id] || "new";
					const config = STATUS_CONFIG[currentStatus];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-lg font-bold text-foreground",
											children: l.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${config.bg} ${config.text} ${config.border}`,
											children: config.label
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${l.email}`,
										className: "mt-1 block text-sm font-medium text-primary hover:underline",
										children: l.email
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 self-start sm:self-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: currentStatus,
										onChange: (e) => handleStatusChange(l.id, e.target.value),
										className: `rounded-full border px-3 py-1.5 text-xs font-semibold shadow-2xs outline-none cursor-pointer ${config.bg} ${config.text} ${config.border}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "new",
												children: "● New Inquiry"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "contacted",
												children: "● Contacted"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "proposal",
												children: "● Proposal Sent"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "converted",
												children: "● Converted / Won"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "closed",
												children: "● Closed / Lost"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "shrink-0 text-xs text-muted-foreground",
										children: formatDate(l.created_at)
									})]
								})]
							}),
							l.interests?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: l.interests.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-secondary px-3 py-1 text-xs font-medium",
									children: i
								}, i))
							}) : null,
							l.budget ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs font-medium text-muted-foreground",
								children: ["Target Budget: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: l.budget
								})]
							}) : null,
							l.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 rounded-xl bg-secondary/40 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-muted-foreground",
									children: "Project Details:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 whitespace-pre-wrap text-sm text-foreground",
									children: l.message
								})]
							}) : null
						]
					}, l.id);
				}), filteredLeads.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-border p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "mx-auto h-8 w-8 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-semibold text-foreground",
							children: "No enquiries found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: filter !== "all" ? "Try clearing the active filter." : "Client briefs will show up here as visitors submit them."
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { AdminLeads as component };
