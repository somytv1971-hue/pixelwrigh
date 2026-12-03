import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+react-email__body.mjs";
import { a as faqs, d as testimonials, f as topServices, i as clientStats, p as whyCopy, s as processSteps, u as site } from "./registry-C4RDx9Jd.mjs";
import { n as fetchProjects, r as fetchPublishedPosts } from "./content-BKHdZrJ1.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as useScroll, r as useTransform, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { Y as ArrowRight, y as Plus } from "../_libs/lucide-react.mjs";
import { d as Magnetic, f as Parallax, l as Reveal, u as Words } from "./router-D4MNagV5.mjs";
import { n as PostCard, r as ProjectCard, t as EmptyState } from "./Cards-Cia3lPKO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CIW4Kop6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TechBackground() {
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let animId;
		let width = canvas.width = window.innerWidth;
		let height = canvas.height = window.innerHeight;
		const mouse = {
			x: -1e3,
			y: -1e3,
			radius: 150
		};
		const handleResize = () => {
			if (!canvas) return;
			width = canvas.width = window.innerWidth;
			height = canvas.height = window.innerHeight;
			initNodes();
		};
		const handleMouseMove = (e) => {
			const rect = canvas.getBoundingClientRect();
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
		};
		const handleMouseLeave = () => {
			mouse.x = -1e3;
			mouse.y = -1e3;
		};
		window.addEventListener("resize", handleResize);
		window.addEventListener("mousemove", handleMouseMove);
		window.addEventListener("mouseleave", handleMouseLeave);
		const colors = [
			"rgba(139, 92, 246, 0.8)",
			"rgba(217, 70, 239, 0.8)",
			"rgba(34, 211, 238, 0.8)",
			"rgba(168, 85, 247, 0.8)"
		];
		let nodes = [];
		const initNodes = () => {
			nodes = [];
			const density = Math.floor(width * height / 14e3);
			const count = Math.min(Math.max(density, 45), 110);
			for (let i = 0; i < count; i++) {
				const x = Math.random() * width;
				const y = Math.random() * height;
				nodes.push({
					x,
					y,
					vx: (Math.random() - .5) * .6,
					vy: (Math.random() - .5) * .6,
					originX: x,
					originY: y,
					radius: Math.random() * 2 + 1.2,
					color: colors[Math.floor(Math.random() * colors.length)] ?? "rgba(139, 92, 246, 0.8)",
					pulsePhase: Math.random() * Math.PI * 2
				});
			}
		};
		initNodes();
		let time = 0;
		const render = () => {
			time += .015;
			ctx.clearRect(0, 0, width, height);
			const maxDist = 140;
			for (let i = 0; i < nodes.length; i++) {
				const n1 = nodes[i];
				if (!n1) continue;
				for (let j = i + 1; j < nodes.length; j++) {
					const n2 = nodes[j];
					if (!n2) continue;
					const dx = n1.x - n2.x;
					const dy = n1.y - n2.y;
					const dist = Math.hypot(dx, dy);
					if (dist < maxDist) {
						const alpha = (1 - dist / maxDist) * .28;
						ctx.beginPath();
						ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
						ctx.lineWidth = .85;
						ctx.moveTo(n1.x, n1.y);
						ctx.lineTo(n2.x, n2.y);
						ctx.stroke();
					}
				}
			}
			for (let i = 0; i < nodes.length; i++) {
				const n = nodes[i];
				if (!n) continue;
				n.x += n.vx + Math.sin(time + n.pulsePhase) * .3;
				n.y += n.vy + Math.cos(time + n.pulsePhase) * .3;
				if (n.x < 0 || n.x > width) n.vx *= -1;
				if (n.y < 0 || n.y > height) n.vy *= -1;
				const mdx = n.x - mouse.x;
				const mdy = n.y - mouse.y;
				const mdist = Math.hypot(mdx, mdy);
				if (mdist < mouse.radius && mdist > 0) {
					const force = (mouse.radius - mdist) / mouse.radius;
					n.x += mdx / mdist * force * 3.5;
					n.y += mdy / mdist * force * 3.5;
				}
				ctx.save();
				ctx.beginPath();
				const pulse = Math.sin(time * 2 + n.pulsePhase) * .5 + 1;
				ctx.arc(n.x, n.y, n.radius * pulse, 0, Math.PI * 2);
				ctx.fillStyle = n.color;
				ctx.shadowColor = n.color;
				ctx.shadowBlur = 8;
				ctx.fill();
				ctx.restore();
			}
			animId = requestAnimationFrame(render);
		};
		render();
		return () => {
			cancelAnimationFrame(animId);
			window.removeEventListener("resize", handleResize);
			window.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("mouseleave", handleMouseLeave);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0 overflow-hidden bg-[oklch(0.06_0.015_290)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -left-[15%] -top-[10%] h-[75vh] w-[75vh] rounded-full opacity-65 blur-[120px]",
				style: {
					background: "radial-gradient(circle, oklch(0.48 0.26 288) 0%, transparent 70%)",
					animation: "mesh-drift-1 20s ease-in-out infinite"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -right-[10%] top-[10%] h-[65vh] w-[65vh] rounded-full opacity-55 blur-[130px]",
				style: {
					background: "radial-gradient(circle, oklch(0.62 0.27 330) 0%, transparent 70%)",
					animation: "mesh-drift-2 25s ease-in-out infinite"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-[5%] left-[20%] h-[60vh] w-[60vh] rounded-full opacity-50 blur-[110px]",
				style: {
					background: "radial-gradient(circle, oklch(0.83 0.12 200) 0%, transparent 70%)",
					animation: "mesh-drift-3 22s ease-in-out infinite"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -bottom-[15%] right-[15%] h-[55vh] w-[55vh] rounded-full opacity-45 blur-[100px]",
				style: {
					background: "radial-gradient(circle, oklch(0.68 0.22 300) 0%, transparent 70%)",
					animation: "mesh-drift-4 18s ease-in-out infinite"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute left-1/2 top-1/2 h-[45vh] w-[85vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]",
				style: {
					background: "radial-gradient(ellipse, oklch(0.52 0.25 296 / 0.35) 0%, transparent 70%)",
					animation: "mesh-pulse 8s ease-in-out infinite"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "absolute inset-0 h-full w-full opacity-[0.05]",
				xmlns: "http://www.w3.org/2000/svg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: "tech-canvas-grid",
					width: "60",
					height: "60",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 60 0 L 0 0 0 60",
						fill: "none",
						stroke: "white",
						strokeWidth: "0.6"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "60",
						cy: "0",
						r: "1.2",
						fill: "rgba(255,255,255,0.4)"
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "100%",
					height: "100%",
					fill: "url(#tech-canvas-grid)"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "absolute inset-0 h-full w-full opacity-85"
			})
		]
	});
}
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
/** Auto-cycling label reel inside the hero. */
function HeroLabelReel() {
	const [i, setI] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => setI((n) => (n + 1) % scenes.length), 3e3);
		return () => clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-8 flex items-center justify-center gap-6",
		children: scenes.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
			type: "button",
			onClick: () => setI(idx),
			className: `relative text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${idx === i ? "text-white" : "text-white/35 hover:text-white/55"}`,
			whileHover: { scale: 1.05 },
			whileTap: { scale: .95 },
			children: [s.label, idx === i && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				layoutId: "hero-tab",
				className: "absolute -bottom-2 left-0 right-0 mx-auto h-0.5 w-full rounded-full bg-gradient-to-r from-violet to-fuchsia",
				transition: {
					type: "spring",
					stiffness: 400,
					damping: 30
				}
			})]
		}, s.label))
	});
}
function Hero() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
	const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);
	const opacity = useTransform(scrollYProgress, [0, .8], [1, 0]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref,
		className: "hero-grain relative flex min-h-[100dvh] items-center overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: { y: bgY },
				className: "absolute inset-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TechBackground, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 z-[1] bg-gradient-to-b from-black/20 via-transparent to-black/40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: {
					y: contentY,
					opacity
				},
				className: "relative z-[3] mx-auto w-full max-w-5xl px-5 py-24 text-center lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: { delay: .5 },
						className: "mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-gradient-to-r from-violet to-fuchsia" }), "Available for new projects · Global Remote Team"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "display-xl text-[3rem] text-white sm:text-[4.5rem] lg:text-[6rem]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Digital design &" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-r from-violet via-fuchsia to-cyan bg-clip-text text-transparent",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "development agency" })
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
						className: "mx-auto mt-7 max-w-xl text-base text-white/60 sm:text-lg",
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
							className: "group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet to-fuchsia px-7 py-3.5 text-sm font-semibold text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 translate-y-full bg-white/20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative",
									children: "Start a project"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "relative h-4 w-4 transition-transform group-hover:translate-x-1" })
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/our-work",
							className: "group relative flex items-center overflow-hidden rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 translate-y-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative",
								children: "See our work"
							})]
						}) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							delay: 1.2,
							duration: .8
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroLabelReel, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-background to-transparent" })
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
