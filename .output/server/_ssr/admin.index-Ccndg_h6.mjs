import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { G as ChartColumn, M as Inbox, V as CircleCheck, Y as ArrowRight, r as Users, y as Plus, z as DollarSign } from "../_libs/lucide-react.mjs";
import { n as formatCurrency, t as computeAnalytics } from "./analytics-C52Wu6d4.mjs";
import { a as XAxis, d as ResponsiveContainer, f as Tooltip, o as Area, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.index-Ccndg_h6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminHome() {
	const [previewRange, setPreviewRange] = (0, import_react.useState)("7d");
	const { data: dbStats } = useQuery({
		queryKey: ["admin", "stats"],
		queryFn: async () => {
			const [posts, published, projects, leads] = await Promise.all([
				supabase.from("posts").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("posts").select("id", {
					count: "exact",
					head: true
				}).eq("status", "published"),
				supabase.from("projects").select("id", {
					count: "exact",
					head: true
				}),
				supabase.from("leads").select("*").order("created_at", { ascending: false })
			]);
			return {
				posts: posts.count ?? 0,
				published: published.count ?? 0,
				projects: projects.count ?? 0,
				leadsList: leads.data ?? [],
				leadsCount: leads.data?.length ?? leads.count ?? 0
			};
		}
	});
	const analytics = (0, import_react.useMemo)(() => {
		const leads = dbStats?.leadsList ?? [];
		return computeAnalytics(leads, previewRange);
	}, [dbStats?.leadsList, previewRange]);
	const cards = [
		{
			label: "Visitors (30d)",
			value: analytics.totalVisitors.toLocaleString(),
			change: `+${analytics.visitorsChange}%`,
			icon: Users,
			color: "text-primary",
			bg: "bg-primary/10"
		},
		{
			label: "Total Leads",
			value: (dbStats?.leadsCount ?? analytics.totalLeads).toLocaleString(),
			change: `+${analytics.leadsChange}%`,
			icon: Inbox,
			color: "text-cyan-600 dark:text-cyan-400",
			bg: "bg-cyan/10"
		},
		{
			label: "Converted Clients",
			value: `${analytics.convertedLeads} (${analytics.conversionRate}%)`,
			change: `+${analytics.conversionRateChange}% win`,
			icon: CircleCheck,
			color: "text-emerald-600 dark:text-emerald-400",
			bg: "bg-emerald-500/10"
		},
		{
			label: "Pipeline Value",
			value: formatCurrency(analytics.pipelineValue),
			change: "Estimated",
			icon: DollarSign,
			color: "text-fuchsia-600 dark:text-fuchsia-400",
			bg: "bg-fuchsia/10"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-3xl sm:text-4xl",
					children: "Studio Overview"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Manage your digital agency content, track traffic metrics, and close incoming leads."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admin/analytics",
						className: "bg-brand shadow-soft inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.02]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4" }), " Live Analytics"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-muted-foreground",
								children: c.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid h-8 w-8 place-items-center rounded-xl ${c.bg} ${c.color}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-display text-3xl font-bold tracking-tight text-foreground",
							children: c.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.change })
						})
					]
				}, c.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-semibold text-foreground",
							children: "Traffic & Inquiries Pulse"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary",
							children: "Live Feed"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Recent visitor volume vs qualified lead conversion trend."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex rounded-full border border-border bg-background p-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewRange("7d"),
								className: `rounded-full px-2.5 py-1 text-xs font-medium ${previewRange === "7d" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
								children: "7 Days"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewRange("30d"),
								className: `rounded-full px-2.5 py-1 text-xs font-medium ${previewRange === "30d" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`,
								children: "30 Days"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin/analytics",
							className: "inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
							children: ["Full Report ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 h-48 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: analytics.timeSeries,
							margin: {
								top: 5,
								right: 5,
								left: -25,
								bottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
									id: "previewGrad",
									x1: "0",
									y1: "0",
									x2: "0",
									y2: "1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "5%",
										stopColor: "#8b5cf6",
										stopOpacity: .35
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "95%",
										stopColor: "#8b5cf6",
										stopOpacity: 0
									})]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									tickLine: false,
									axisLine: false,
									tick: {
										fontSize: 10,
										fill: "oklch(var(--muted-foreground))"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload, label }) => {
									if (active && payload && payload.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-border bg-popover p-2 text-xs shadow-md",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-foreground",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-primary",
											children: [payload[0]?.value, " Visitors"]
										})]
									});
									return null;
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "visitors",
									stroke: "#8b5cf6",
									strokeWidth: 2,
									fillOpacity: 1,
									fill: "url(#previewGrad)"
								})
							]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: "Blog Articles"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-gradient font-display text-3xl font-bold",
								children: dbStats?.posts ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [dbStats?.published ?? 0, " published live"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/posts/$id",
								params: { id: "new" },
								className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Write new post"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: "Portfolio Projects"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-gradient font-display text-3xl font-bold",
								children: dbStats?.projects ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Showcase case studies"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/projects/$id",
								params: { id: "new" },
								className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add new project"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: "Incoming Inquiries"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-gradient font-display text-3xl font-bold",
								children: dbStats?.leadsCount ?? 0
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Client project briefs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/leads",
								className: "mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
								children: ["Review all leads ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { AdminHome as component };
