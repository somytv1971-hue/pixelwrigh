import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
import { i as formatDate } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { H as ChevronRight, J as ArrowUpRight, M as Inbox, V as CircleCheck, f as Tablet, g as RefreshCw, h as Smartphone, k as Laptop, r as Users, z as DollarSign } from "../_libs/lucide-react.mjs";
import { i as saveLeadStatus, n as formatCurrency, r as getStoredLeadStatuses, t as computeAnalytics } from "./analytics-C52Wu6d4.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, p as Legend, r as BarChart, s as CartesianGrid, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.analytics-DgMSebY_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_CONFIG = {
	new: {
		label: "New",
		bg: "bg-blue-500/10",
		text: "text-blue-500 dark:text-blue-400",
		border: "border-blue-500/20",
		dot: "bg-blue-500"
	},
	contacted: {
		label: "Contacted",
		bg: "bg-amber-500/10",
		text: "text-amber-500 dark:text-amber-400",
		border: "border-amber-500/20",
		dot: "bg-amber-500"
	},
	proposal: {
		label: "Proposal Sent",
		bg: "bg-purple-500/10",
		text: "text-purple-500 dark:text-purple-400",
		border: "border-purple-500/20",
		dot: "bg-purple-500"
	},
	converted: {
		label: "Converted / Won",
		bg: "bg-emerald-500/10",
		text: "text-emerald-500 dark:text-emerald-400",
		border: "border-emerald-500/20",
		dot: "bg-emerald-500"
	},
	closed: {
		label: "Closed / Lost",
		bg: "bg-muted",
		text: "text-muted-foreground",
		border: "border-border",
		dot: "bg-muted-foreground"
	}
};
function CustomChartTooltip({ active, payload, label }) {
	if (active && payload && payload.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border/80 bg-popover/95 p-3.5 shadow-xl backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 space-y-1.5",
			children: payload.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-4 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5 font-medium",
					style: { color: entry.color },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-2 w-2 rounded-full",
							style: { backgroundColor: entry.color }
						}),
						entry.name,
						":"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: entry.value.toLocaleString()
				})]
			}, `tooltip-${index}`))
		})]
	});
	return null;
}
function AdminAnalyticsPage() {
	const [timeframe, setTimeframe] = (0, import_react.useState)("30d");
	const [activeMetric, setActiveMetric] = (0, import_react.useState)("all");
	const [leadStatuses, setLeadStatuses] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		setLeadStatuses(getStoredLeadStatuses());
		const handleUpdate = () => {
			setLeadStatuses(getStoredLeadStatuses());
		};
		window.addEventListener("lead-status-updated", handleUpdate);
		return () => window.removeEventListener("lead-status-updated", handleUpdate);
	}, []);
	const { data: leads = [], refetch, isRefetching } = useQuery({
		queryKey: [
			"admin",
			"analytics",
			"leads"
		],
		queryFn: async () => {
			const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
			if (error) throw error;
			return data ?? [];
		}
	});
	const analytics = (0, import_react.useMemo)(() => {
		return computeAnalytics(leads, timeframe, leadStatuses);
	}, [
		leads,
		timeframe,
		leadStatuses
	]);
	const handleStatusChange = (leadId, newStatus) => {
		saveLeadStatus(leadId, newStatus);
		setLeadStatuses((prev) => ({
			...prev,
			[leadId]: newStatus
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 pb-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display-xl text-3xl sm:text-4xl",
						children: "Analytics & Growth"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" }), "Live"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Real-time traffic performance, conversion funnel, and client lead pipeline."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-full border border-border bg-background p-1 shadow-xs",
						children: [
							{
								id: "7d",
								label: "7 Days"
							},
							{
								id: "30d",
								label: "30 Days"
							},
							{
								id: "90d",
								label: "90 Days"
							},
							{
								id: "1y",
								label: "1 Year"
							}
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTimeframe(t.id),
							className: `rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${timeframe === t.id ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`,
							children: t.label
						}, t.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void refetch(),
						disabled: isRefetching,
						className: "flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-foreground",
						title: "Refresh metrics",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${isRefetching ? "animate-spin text-primary" : ""}` })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
									children: "Total Visitors"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-xl bg-violet/10 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex items-baseline gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-bold tracking-tight text-foreground",
									children: analytics.totalVisitors.toLocaleString()
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-center gap-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center text-emerald-600 dark:text-emerald-400 font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" }),
										" +",
										analytics.visitorsChange,
										"%"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "vs previous period"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 text-xs text-muted-foreground",
								children: [analytics.totalPageviews.toLocaleString(), " total pageviews"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
									children: "Project Leads"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-xl bg-cyan/10 text-cyan-600 dark:text-cyan-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex items-baseline gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gradient font-display text-3xl font-bold tracking-tight",
									children: analytics.totalLeads.toLocaleString()
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-center gap-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center text-emerald-600 dark:text-emerald-400 font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" }),
										" +",
										analytics.leadsChange,
										"%"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "inbound briefs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 text-xs text-muted-foreground",
								children: [leads.length, " recorded in database"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
									children: "Converted Clients"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-bold tracking-tight text-foreground",
									children: analytics.convertedLeads
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-semibold text-emerald-600 dark:text-emerald-400",
									children: [
										"(",
										analytics.conversionRate,
										"% rate)"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-center gap-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center text-emerald-600 dark:text-emerald-400 font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" }),
										" +",
										analytics.conversionRateChange,
										"%"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "lead-to-client win rate"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 text-xs text-muted-foreground",
								children: [formatCurrency(analytics.convertedRevenue), " closed revenue"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
									children: "Active Pipeline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 place-items-center rounded-xl bg-fuchsia/10 text-fuchsia-600 dark:text-fuchsia-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex items-baseline gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-3xl font-bold tracking-tight text-foreground",
									children: formatCurrency(analytics.pipelineValue)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex items-center gap-1.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Avg duration:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: analytics.avgDuration
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "• Bounce:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: analytics.bounceRate
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 text-xs text-muted-foreground",
								children: "Estimated from client budget ranges"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-foreground",
						children: "Traffic & Inquiries Trend"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Daily visitor volume, page engagement, and qualified lead acquisitions."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveMetric("all"),
								className: `rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${activeMetric === "all" ? "bg-ink text-ink-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`,
								children: "Combined View"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveMetric("visitors"),
								className: `rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${activeMetric === "visitors" ? "bg-ink text-ink-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`,
								children: "Visitors Only"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveMetric("leads"),
								className: `rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${activeMetric === "leads" ? "bg-ink text-ink-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`,
								children: "Leads Only"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 h-80 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: analytics.timeSeries,
							margin: {
								top: 10,
								right: 10,
								left: -20,
								bottom: 0
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "colorVisitors",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "5%",
											stopColor: "#8b5cf6",
											stopOpacity: .4
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "95%",
											stopColor: "#8b5cf6",
											stopOpacity: 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "colorPageviews",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "5%",
											stopColor: "#06b6d4",
											stopOpacity: .3
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "95%",
											stopColor: "#06b6d4",
											stopOpacity: 0
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "colorLeads",
										x1: "0",
										y1: "0",
										x2: "0",
										y2: "1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "5%",
											stopColor: "#ec4899",
											stopOpacity: .6
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "95%",
											stopColor: "#ec4899",
											stopOpacity: 0
										})]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									vertical: false,
									stroke: "oklch(var(--border))",
									opacity: .3
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									tickLine: false,
									axisLine: false,
									tick: {
										fontSize: 11,
										fill: "oklch(var(--muted-foreground))"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tickLine: false,
									axisLine: false,
									tick: {
										fontSize: 11,
										fill: "oklch(var(--muted-foreground))"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomChartTooltip, {}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
									verticalAlign: "top",
									align: "right",
									iconType: "circle",
									wrapperStyle: {
										paddingBottom: 15,
										fontSize: 12
									}
								}),
								(activeMetric === "all" || activeMetric === "visitors") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "visitors",
									name: "Visitors",
									stroke: "#8b5cf6",
									strokeWidth: 2.5,
									fillOpacity: 1,
									fill: "url(#colorVisitors)"
								}),
								activeMetric === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "pageviews",
									name: "Pageviews",
									stroke: "#06b6d4",
									strokeWidth: 2,
									strokeDasharray: "4 4",
									fillOpacity: 1,
									fill: "url(#colorPageviews)"
								}),
								(activeMetric === "all" || activeMetric === "leads") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "leads",
									name: "Inquiries (Leads)",
									stroke: "#ec4899",
									strokeWidth: 3,
									fillOpacity: 1,
									fill: "url(#colorLeads)"
								})
							]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-foreground",
						children: "Client Acquisition Funnel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Conversion pathway from anonymous visitors to signed clients."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-semibold text-primary",
						children: [
							"Overall Conversion: ",
							analytics.conversionRate,
							"%"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 space-y-4",
					children: analytics.funnel.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-5 w-5 items-center justify-center rounded-full bg-secondary font-mono text-[10px] font-bold text-foreground",
										children: idx + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: step.stage
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "hidden text-muted-foreground sm:inline",
										children: ["— ", step.description]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-foreground",
									children: step.count.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "w-12 text-right font-mono text-muted-foreground",
									children: [step.percentage, "%"]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-3 w-full overflow-hidden rounded-full bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full transition-all duration-500",
								style: {
									width: `${Math.max(3, step.percentage)}%`,
									background: idx === 0 ? "#8b5cf6" : idx === 1 ? "#a855f7" : idx === 2 ? "#06b6d4" : idx === 3 ? "#ec4899" : "#10b981"
								}
							})
						})]
					}, step.stage))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold text-foreground",
							children: "Traffic Channels"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Where your agency visitors originate from."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col items-center sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-56 w-56",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
										data: analytics.trafficSources,
										cx: "50%",
										cy: "50%",
										innerRadius: 55,
										outerRadius: 80,
										paddingAngle: 4,
										dataKey: "value",
										children: analytics.trafficSources.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, `cell-${index}`))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomChartTooltip, {}) })] })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex-1 space-y-2 sm:mt-0 sm:pl-6",
								children: analytics.trafficSources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2.5 w-2.5 rounded-full",
											style: { backgroundColor: source.color }
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground",
											children: source.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: source.value.toLocaleString()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "w-8 text-right font-mono font-semibold text-foreground",
											children: [source.percentage, "%"]
										})]
									})]
								}, source.name))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-semibold text-foreground",
							children: "Top Inquired Services"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Service interest breakdown based on client briefs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 h-64 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: analytics.serviceDemand,
									layout: "vertical",
									margin: {
										top: 5,
										right: 20,
										left: 40,
										bottom: 5
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											strokeDasharray: "3 3",
											horizontal: false,
											stroke: "oklch(var(--border))",
											opacity: .3
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											type: "number",
											tick: {
												fontSize: 10,
												fill: "oklch(var(--muted-foreground))"
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											type: "category",
											dataKey: "name",
											tick: {
												fontSize: 11,
												fill: "oklch(var(--foreground))"
											},
											width: 110
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomChartTooltip, {}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											dataKey: "count",
											name: "Inquiries",
											fill: "#8b5cf6",
											radius: [
												0,
												6,
												6,
												0
											]
										})
									]
								})
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: analytics.deviceDistribution.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-border bg-background p-5 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid h-8 w-8 place-items-center rounded-lg bg-secondary text-foreground",
									children: [
										d.device === "Desktop" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "h-4 w-4" }),
										d.device === "Mobile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4" }),
										d.device === "Tablet" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tablet, { className: "h-4 w-4" })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: d.device
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display text-lg font-bold text-foreground",
								children: [d.percentage, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full",
								style: {
									width: `${d.percentage}%`,
									backgroundColor: d.color
								}
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-right text-xs text-muted-foreground",
							children: [d.count.toLocaleString(), " visits"]
						})
					]
				}, d.device))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-background p-6 shadow-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-foreground",
						children: "Lead Conversion Pipeline"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Update lead status to recalculate live conversion rates and win metrics."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admin/leads",
						className: "inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline",
						children: ["View all leads ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold",
									children: "Client Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold",
									children: "Contact"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold",
									children: "Budget"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold",
									children: "Services"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold",
									children: "Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "pb-3 font-semibold text-right",
									children: "Conversion Status"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-border/60",
							children: [leads.slice(0, 8).map((lead) => {
								const currentStatus = leadStatuses[lead.id] || "new";
								const config = STATUS_CONFIG[currentStatus];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-secondary/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 font-semibold text-foreground",
											children: lead.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: `mailto:${lead.email}`,
												className: "text-primary hover:underline",
												children: lead.email
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 font-medium text-foreground",
											children: lead.budget ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px]",
												children: lead.budget
											}) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex max-w-[200px] flex-wrap gap-1",
												children: lead.interests?.slice(0, 2).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full bg-secondary/80 px-2 py-0.5 text-[10px]",
													children: i
												}, i))
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 text-muted-foreground",
											children: formatDate(lead.created_at)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3.5 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: currentStatus,
												onChange: (e) => handleStatusChange(lead.id, e.target.value),
												className: `rounded-full border px-3 py-1 text-xs font-semibold shadow-2xs outline-none transition-colors cursor-pointer ${config.bg} ${config.text} ${config.border}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "new",
														children: "● New"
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
											})
										})
									]
								}, lead.id);
							}), leads.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 6,
								className: "py-8 text-center text-muted-foreground",
								children: "No lead submissions recorded yet. New contact briefs will appear here automatically."
							}) })]
						})]
					})
				})]
			})
		]
	});
}
//#endregion
export { AdminAnalyticsPage as component };
