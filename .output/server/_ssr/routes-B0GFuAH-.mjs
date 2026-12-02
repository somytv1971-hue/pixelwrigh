import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { a as faqs, d as testimonials, f as topServices, i as clientStats, p as whyCopy, s as processSteps, u as site } from "./registry-DZYagpj6.mjs";
import { n as fetchProjects, r as fetchPublishedPosts } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as useScroll, r as useTransform, s as AnimatePresence, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { Y as ArrowRight, y as Plus } from "../_libs/lucide-react.mjs";
import { c as MaskReveal, d as Magnetic, f as Parallax, l as Reveal, o as Blobs, u as Words } from "./router-7tbJi8xU.mjs";
import { n as PostCard, r as ProjectCard, t as EmptyState } from "./Cards-Dn-uN4L1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B0GFuAH-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Marquee() {
	const items = [
		"Websites",
		"E-commerce",
		"SaaS",
		"Automation",
		"AI assistants",
		"Branding",
		"Motion"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "group border-y border-border py-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]",
			children: [
				...items,
				...items,
				...items,
				...items
			].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-display text-xl font-semibold text-muted-foreground",
				children: [
					item,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient",
						children: "✦"
					})
				]
			}, `${item}-${i}`))
		})
	});
}
var scenes = [
	{
		bg: "bg-scene-1",
		label: "Websites",
		caption: "Experience real estate agility"
	},
	{
		bg: "bg-scene-2",
		label: "SaaS",
		caption: "Dashboards people actually enjoy"
	},
	{
		bg: "bg-scene-3",
		label: "E-commerce",
		caption: "Stores built to convert"
	},
	{
		bg: "bg-scene-4",
		label: "Automation",
		caption: "Work that runs itself"
	}
];
/** Auto-cycling showreel like the reference video: scenes crossfade with a slow zoom. */
function HeroReel() {
	const [i, setI] = (0, import_react.useState)(0);
	const scene = scenes[i];
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => setI((n) => (n + 1) % scenes.length), 3400);
		return () => clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shadow-soft relative aspect-[16/8] w-full overflow-hidden rounded-[2rem] bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: `absolute inset-0 ${scene.bg}`,
				initial: {
					opacity: 0,
					scale: 1.16,
					filter: "blur(10px)"
				},
				animate: {
					opacity: 1,
					scale: 1.02,
					filter: "blur(0px)"
				},
				exit: {
					opacity: 0,
					scale: 1,
					filter: "blur(6px)"
				},
				transition: {
					duration: 1.2,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 grid place-items-center px-8 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 14
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .25,
							duration: .6
						},
						className: "text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-ink-foreground/70",
						children: scene.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-4 block overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							className: "font-display block text-2xl font-bold text-ink-foreground sm:text-4xl lg:text-5xl",
							initial: {
								y: "110%",
								rotate: 3
							},
							animate: {
								y: "0%",
								rotate: 0
							},
							transition: {
								delay: .15,
								duration: .9,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							children: scene.caption
						})
					})] })
				})
			}, i)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2",
			children: scenes.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": s.label,
				onClick: () => setI(idx),
				className: "h-1 w-10 overflow-hidden rounded-full bg-ink-foreground/25",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					className: "block h-full bg-ink-foreground/90",
					initial: false,
					animate: { scaleX: idx === i ? 1 : 0 },
					style: { originX: 0 },
					transition: {
						duration: idx === i ? 3.4 : .3,
						ease: "linear"
					}
				})
			}, s.label))
		})]
	});
}
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
	const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref,
		className: "relative overflow-hidden px-5 pb-16 pt-16 lg:px-8 lg:pt-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blobs, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-5xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: .5 },
						className: "mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-brand h-2 w-2 rounded-full" }), " Available for new projects · Global Remote Team"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "display-xl text-[3rem] sm:text-[4.5rem] lg:text-[6rem]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Digital design &" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, {
								text: "development agency",
								className: "text-gradient"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .75,
							duration: .8
						},
						className: "mx-auto mt-7 max-w-xl text-base text-muted-foreground sm:text-lg",
						children: "We design and build digital products, brands and websites for companies ready to move beyond the ordinary."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .9,
							duration: .8
						},
						className: "mt-10 flex flex-wrap justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							"data-cursor-label": "Go",
							className: "bg-ink group relative flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-ink-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-brand absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative",
									children: "Start a project"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "relative h-4 w-4 transition-transform group-hover:translate-x-1" })
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/our-work",
							className: "group relative flex items-center overflow-hidden rounded-full border border-border px-7 py-3.5 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative",
								children: "See our work"
							})]
						}) })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: {
					scale,
					y
				},
				className: "mx-auto mt-16 w-full max-w-6xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MaskReveal, {
					className: "rounded-[2rem]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroReel, {})
				})
			})
		]
	});
}
function ClientCard({ testimonial, index, progress }) {
	const reduceMotion = useReducedMotion();
	const isLowerCard = index > 2;
	const startX = index === 0 ? "100%" : index === 2 ? "-100%" : "0%";
	const startY = index === 1 ? "0%" : isLowerCard ? "-72%" : "46%";
	const startRotate = index === 0 ? -8 : index === 2 ? 8 : isLowerCard ? -4 : 0;
	const x = useTransform(progress, [.08, .78], [reduceMotion ? "0%" : startX, "0%"]);
	const y = useTransform(progress, [.08, .78], [reduceMotion ? "0%" : startY, "0%"]);
	const rotate = useTransform(progress, [.08, .78], [reduceMotion ? 0 : startRotate, 0]);
	const opacity = useTransform(progress, [0, .16], [0, 1]);
	const scale = useTransform(progress, [.08, .78], [reduceMotion ? 1 : .92, 1]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.figure, {
		style: {
			x,
			y,
			rotate,
			opacity,
			scale,
			zIndex: 10 - index
		},
		className: `relative flex min-h-64 flex-col justify-between border border-border p-7 md:min-h-72 ${index % 2 === 1 ? "bg-accent" : "bg-secondary"} ${isLowerCard ? "md:col-start-2" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-4xl leading-none text-foreground/25",
				children: "”"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-4 text-sm leading-relaxed text-foreground/80",
				children: testimonial.quote
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "mt-8 border-t border-foreground/10 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-bold",
					children: testimonial.client
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground",
					children: testimonial.role
				})]
			})
		]
	});
}
/** Scroll-linked fan-to-grid sequence matched to the supplied client animation. */
function Clients() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "center center"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref,
		className: "overflow-hidden px-5 py-24 lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					y: 18,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "display-xl text-center text-4xl sm:text-5xl lg:text-6xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Trusted by our clients" })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative mt-16 grid gap-3 md:grid-cols-3",
					children: testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientCard, {
						testimonial: t,
						index: i,
						progress: scrollYProgress
					}, t.client))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-24 border-t border-border pt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground",
							children: ["Why ", site.name]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl text-lg leading-relaxed sm:text-xl",
							children: whyCopy
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-14 grid gap-3 md:grid-cols-3",
						children: clientStats.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 90,
								rotate: i === 0 ? -4 : i === 2 ? 4 : 0
							},
							whileInView: {
								opacity: 1,
								y: 0,
								rotate: 0
							},
							viewport: {
								once: false,
								margin: "-8%"
							},
							transition: {
								duration: .85,
								delay: i * .08,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `h-full border border-border p-8 ${i % 2 === 0 ? "bg-accent" : "bg-secondary"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-brand block h-2 w-2 rounded-full" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display mt-10 text-4xl font-bold sm:text-5xl",
										children: s.value
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
										children: s.label
									})
								]
							})
						}, s.label))
					})]
				})
			]
		})
	});
}
function Faq() {
	const [open, setOpen] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-ink px-5 py-24 text-ink-foreground lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "display-xl text-5xl sm:text-7xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "FAQ" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14",
				children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-white/15",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOpen(open === i ? null : i),
						className: "flex w-full items-center justify-between gap-6 py-6 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base font-medium sm:text-lg",
							children: f.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: `h-5 w-5 shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}` })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: false,
						animate: {
							height: open === i ? "auto" : 0,
							opacity: open === i ? 1 : 0
						},
						className: "overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-3xl pb-7 text-sm leading-relaxed text-white/65",
							children: f.a
						})
					})]
				}, f.q))
			})]
		})
	});
}
function Index() {
	const { data: projects = [] } = useQuery({
		queryKey: ["projects"],
		queryFn: () => fetchProjects()
	});
	const { data: posts = [] } = useQuery({
		queryKey: ["posts", 3],
		queryFn: () => fetchPublishedPosts(3)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "px-5 py-24 lg:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display-xl min-w-0 text-4xl sm:text-6xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Selected work" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/our-work",
							className: "text-sm font-semibold underline underline-offset-4",
							children: "All projects"
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2",
						children: projects.slice(0, 4).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .06,
							className: i % 2 === 1 ? "sm:mt-16" : "",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, { project: p })
						}, p.id))
					}),
					projects.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: "Projects will appear here",
							hint: "Add your first project from the admin panel and it shows up instantly."
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clients, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-secondary/50 px-5 py-24 lg:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-xl text-4xl sm:text-6xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Our solutions" })
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-4 md:grid-cols-2",
					children: topServices.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .05,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: s.slug },
							"data-cursor-label": "Open",
							className: "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-background p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-soft",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bg-brand absolute inset-x-0 bottom-0 h-1 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
										children: ["0", i + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-2xl font-semibold",
										children: s.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted-foreground",
										children: s.short
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary",
									children: ["Explore", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
								})
							]
						})
					}, s.slug))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "px-5 py-24 lg:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-xl text-4xl sm:text-6xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "How we work" })
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4",
					children: processSteps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: i * .07,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
								distance: 24,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-gradient font-display text-5xl font-bold",
									children: s.n
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-xl font-semibold",
								children: s.t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: s.d
							})
						]
					}, s.n))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "px-5 pb-24 lg:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "display-xl min-w-0 text-4xl sm:text-6xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "From the blog" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/blog",
							className: "text-sm font-semibold underline underline-offset-4",
							children: "All articles"
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
						children: posts.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .06,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p })
						}, p.id))
					}),
					posts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: "No articles published yet",
							hint: "Write your first post in the admin panel."
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, {})
	] });
}
//#endregion
export { Index as component };
