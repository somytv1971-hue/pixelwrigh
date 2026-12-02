import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as Body } from "../_libs/react+react-email__body.mjs";
import { t as Button } from "../_libs/react-email__button.mjs";
import { t as Container } from "../_libs/react-email__container.mjs";
import { t as Head } from "../_libs/react-email__head.mjs";
import { t as Heading } from "../_libs/react-email__heading.mjs";
import { t as Html } from "../_libs/react-email__html.mjs";
import { t as Link } from "../_libs/react-email__link.mjs";
import { t as Preview } from "../_libs/react-email__preview.mjs";
import { n as render } from "../_libs/@react-email/render+[...].mjs";
import { t as Text } from "../_libs/react-email__text.mjs";
import { c as serviceBySlug, f as topServices, n as automationChildren, t as TEMPLATES, u as site } from "./registry-DZYagpj6.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { t as fetchPostBySlug } from "./content-BKHdZrJ1.mjs";
import { H as notFound, S as useRouter, _ as lazyRouteComponent, b as Link$1, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as createAuthEmailHandler } from "../_libs/@lovable.dev/email-js+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { a as useScroll, i as useMotionValue, n as useSpring, r as useTransform, s as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { E as Linkedin, J as ArrowUpRight, K as Calendar, L as Facebook, U as ChevronDown, j as Instagram, t as X, x as Menu } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-7tbJi8xU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DI54amHA.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function Logo({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
		to: "/",
		className: "group flex items-center gap-2.5",
		"aria-label": `${site.name} home`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "bg-brand shadow-soft relative grid h-9 w-9 place-items-center rounded-[0.7rem] transition-transform duration-300 group-hover:rotate-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-[1.05rem] font-bold text-primary-foreground",
				children: site.name.charAt(0).toLowerCase()
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `font-display text-[1.35rem] font-bold tracking-tight ${light ? "text-ink-foreground" : "text-foreground"}`,
			children: [site.name.toLowerCase(), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gradient",
				children: "."
			})]
		})]
	});
}
var links = [
	{
		label: "Home",
		to: "/"
	},
	{
		label: "Our work",
		to: "/our-work"
	},
	{
		label: "Services",
		to: "/services",
		dropdown: true
	},
	{
		label: "About",
		to: "/about"
	},
	{
		label: "Blog",
		to: "/blog"
	}
];
function Navbar() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [hover, setHover] = (0, import_react.useState)(false);
	const [subOpen, setSubOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOpen(false);
		setHover(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `sticky top-0 z-50 transition-colors duration-300 ${scrolled ? "border-b border-border/70 bg-background/80 backdrop-blur-xl" : "bg-transparent"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex min-w-0 items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-1 lg:flex",
					children: [links.map((l) => l.dropdown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						onMouseEnter: () => setHover(true),
						onMouseLeave: () => {
							setHover(false);
							setSubOpen(false);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: l.to,
							className: "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
							activeProps: { className: "text-foreground" },
							children: [l.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: hover && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: 6
							},
							transition: { duration: .2 },
							className: "shadow-soft absolute left-0 top-full w-72 rounded-3xl border border-border bg-popover p-2",
							children: topServices.map((s) => s.slug === "automation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								onMouseEnter: () => setSubOpen(true),
								onMouseLeave: () => setSubOpen(false),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: "/services/$slug",
									params: { slug: s.slug },
									className: "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary",
									children: [s.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5 -rotate-90" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: subOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: {
										opacity: 0,
										x: -8
									},
									animate: {
										opacity: 1,
										x: 0
									},
									exit: {
										opacity: 0,
										x: -6
									},
									transition: { duration: .18 },
									className: "shadow-soft absolute left-full top-0 ml-2 w-64 rounded-3xl border border-border bg-popover p-2",
									children: automationChildren.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/services/$slug",
										params: { slug: c.slug },
										className: "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary",
										children: c.name
									}, c.slug))
								}) })]
							}, s.slug) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/services/$slug",
								params: { slug: s.slug },
								className: "block rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary",
								children: s.name
							}, s.slug))
						}) })]
					}, l.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: l.to,
						className: "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
						activeProps: { className: "text-foreground" },
						activeOptions: { exact: l.to === "/" },
						children: l.label
					}, l.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/contact",
						className: "bg-ink ml-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground transition-transform duration-300 hover:scale-105",
						children: "Contact"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setOpen((v) => !v),
					"aria-label": "Toggle menu",
					className: "bg-ink grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-foreground lg:hidden",
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				height: 0,
				opacity: 0
			},
			animate: {
				height: "auto",
				opacity: 1
			},
			exit: {
				height: 0,
				opacity: 0
			},
			className: "overflow-hidden border-t border-border bg-background lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1 px-5 py-4",
				children: [
					links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: l.to,
						className: "block rounded-2xl px-3 py-3 text-base font-medium hover:bg-secondary",
						children: l.label
					}, l.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 rounded-2xl bg-secondary/60 p-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Services"
						}), topServices.concat(automationChildren).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/services/$slug",
							params: { slug: s.slug },
							className: `block rounded-xl px-3 py-2 text-sm hover:bg-background ${s.parent ? "pl-6 text-muted-foreground" : ""}`,
							children: s.name
						}, s.slug))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/contact",
						className: "bg-ink mt-3 block rounded-full px-5 py-3 text-center text-sm font-semibold text-ink-foreground",
						children: "Contact"
					})
				]
			})
		}) })]
	});
}
/** Cuberto-style magnetic element: gently pulls toward the cursor and springs back. */
function Magnetic({ children, className, strength = .35 }) {
	const ref = (0, import_react.useRef)(null);
	const x = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 18,
		mass: .4
	});
	const y = useSpring(useMotionValue(0), {
		stiffness: 220,
		damping: 18,
		mass: .4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		className,
		style: {
			x,
			y
		},
		onPointerMove: (e) => {
			const el = ref.current;
			if (!el || e.pointerType !== "mouse") return;
			const r = el.getBoundingClientRect();
			x.set((e.clientX - (r.left + r.width / 2)) * strength);
			y.set((e.clientY - (r.top + r.height / 2)) * strength);
		},
		onPointerLeave: () => {
			x.set(0);
			y.set(0);
		},
		children
	});
}
/** 3D tilt + inner parallax used on media cards. */
function Tilt({ children, className }) {
	const ref = (0, import_react.useRef)(null);
	const rx = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 20
	});
	const ry = useSpring(useMotionValue(0), {
		stiffness: 180,
		damping: 20
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		className,
		style: {
			rotateX: rx,
			rotateY: ry,
			transformPerspective: 900
		},
		onPointerMove: (e) => {
			const el = ref.current;
			if (!el || e.pointerType !== "mouse") return;
			const r = el.getBoundingClientRect();
			ry.set((e.clientX - (r.left + r.width / 2)) / r.width * 12);
			rx.set((r.top + r.height / 2 - e.clientY) / r.height * 12);
		},
		onPointerLeave: () => {
			rx.set(0);
			ry.set(0);
		},
		children
	});
}
/** Scroll-linked parallax wrapper (moves content as the section passes the viewport). */
function Parallax({ children, distance = 60, className }) {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			style: { y },
			children
		})
	});
}
/** Cuberto page-load wipe: a gradient curtain sliding away on every route change. */
function PageTransition({ routeKey }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		"aria-hidden": true,
		className: "bg-brand pointer-events-none fixed inset-0 z-[95] origin-top",
		initial: { scaleY: 1 },
		animate: { scaleY: 0 },
		transition: {
			duration: .8,
			ease: [
				.76,
				0,
				.24,
				1
			]
		},
		style: { transformOrigin: "top" }
	}, routeKey);
}
function Reveal({ children, delay = 0, y = 28, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: {
			opacity: 0,
			y
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-80px"
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children
	});
}
/**
* Masked per-word entrance (Cuberto headline reveal). Words slide up from behind
* a clipping mask, staggered, and trigger when the heading scrolls into view.
*/
function Words({ text, className, delay = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		initial: "hidden",
		whileInView: "show",
		viewport: {
			once: true,
			margin: "-12%"
		},
		transition: {
			staggerChildren: .06,
			delayChildren: delay
		},
		children: text.split(" ").map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "inline-block overflow-hidden pb-[0.08em] align-bottom",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
				className: `inline-block ${className ?? ""}`,
				variants: {
					hidden: {
						y: "115%",
						rotate: 4,
						opacity: 0
					},
					show: {
						y: "0%",
						rotate: 0,
						opacity: 1
					}
				},
				transition: {
					duration: .9,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				children: [word, "\xA0"]
			})
		}, `${word}-${i}`))
	});
}
/** Character-level shuffle-in used for smaller eyebrow/label text. */
function Chars({ text, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
		className,
		initial: "hidden",
		whileInView: "show",
		viewport: { once: true },
		transition: { staggerChildren: .022 },
		children: text.split("").map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			className: "inline-block",
			variants: {
				hidden: {
					opacity: 0,
					y: 10
				},
				show: {
					opacity: 1,
					y: 0
				}
			},
			transition: {
				duration: .4,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			children: c === " " ? "\xA0" : c
		}, `${c}-${i}`))
	});
}
/** Image/media mask reveal: a curtain slides off the media as it enters view. */
function MaskReveal({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		className: `relative overflow-hidden ${className ?? ""}`,
		initial: "hidden",
		whileInView: "show",
		viewport: {
			once: true,
			margin: "-10%"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			className: "h-full w-full",
			variants: {
				hidden: { scale: 1.14 },
				show: { scale: 1 }
			},
			transition: {
				duration: 1.1,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			"aria-hidden": true,
			className: "bg-brand absolute inset-0 origin-bottom",
			variants: {
				hidden: { scaleY: 1 },
				show: { scaleY: 0 }
			},
			transition: {
				duration: .9,
				ease: [
					.76,
					0,
					.24,
					1
				]
			}
		})]
	});
}
function Blobs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-brand animate-blob absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-brand animate-blob absolute -right-32 top-56 h-[24rem] w-[24rem] rounded-full opacity-20 blur-3xl",
			style: { animationDelay: "-6s" }
		})]
	});
}
function SocialIcon({ label }) {
	if (label === "Facebook") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-4 w-4" });
	if (label === "Instagram") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" });
	if (label === "LinkedIn") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { className: "h-4 w-4" });
	if (label === "Twitter" || label === "X") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "h-3.5 w-3.5 fill-current",
		viewBox: "0 0 24 24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { className: "h-4 w-4" });
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-ink text-ink-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden border-b border-white/10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-brand absolute -bottom-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-7xl px-5 py-24 text-center lg:px-8 lg:py-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "display-xl text-4xl sm:text-6xl lg:text-7xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { text: "Have an idea?" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Magnetic, {
					className: "mt-2 inline-block",
					strength: .28,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/contact",
						"data-cursor-label": "Talk",
						className: "display-xl inline-block border-b-2 border-white/60 text-4xl transition-colors hover:border-white sm:text-6xl lg:text-7xl",
						children: "Tell us about it"
					})
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 py-16 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { light: true }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: site.meetingUrl || "https://calendly.com/rjrisuan/30min",
							target: "_blank",
							rel: "noopener noreferrer",
							"data-cursor-label": "Book",
							className: "group inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black shadow-soft transition-all duration-300 hover:scale-[1.03] hover:bg-white/95 hover:shadow-white/20 active:scale-[0.98]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4 text-primary transition-transform duration-300 group-hover:rotate-12" }),
								"Book Your Meeting",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" })
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-sm text-sm leading-relaxed text-white/80",
							children: site.office
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-x-14 gap-y-3 text-sm text-left",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/services",
							className: "text-white/70 transition-colors hover:text-white",
							children: "Services"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/blog",
							className: "text-white/70 transition-colors hover:text-white",
							children: "Blog"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/our-work",
							className: "text-white/70 transition-colors hover:text-white",
							children: "Our work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/services/$slug",
							params: { slug: "automation" },
							className: "text-white/70 transition-colors hover:text-white",
							children: "Automation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/about",
							className: "text-white/70 transition-colors hover:text-white",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/contact",
							className: "text-white/70 transition-colors hover:text-white",
							children: "Contact"
						}),
						topServices.slice(0, 2).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/services/$slug",
							params: { slug: s.slug },
							className: "text-white/70 transition-colors hover:text-white",
							children: s.name
						}, s.slug))
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-16 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "min-w-0 text-xs text-white/50",
					children: [
						"© ",
						site.year,
						", ",
						site.name,
						" · ",
						site.tagline
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex shrink-0 gap-2",
					children: site.socials.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: s.href,
						target: "_blank",
						rel: "noreferrer",
						"aria-label": s.label,
						className: "grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white/25 hover:text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialIcon, { label: s.label })
					}, s.label))
				})]
			})]
		})]
	});
}
/**
* Cuberto-style cursor: a solid dot plus a lagging gradient blob that grows and
* shows a contextual label ("View", "Open", "Read") on interactive elements.
*/
function Cursor() {
	const ringRef = (0, import_react.useRef)(null);
	const dotRef = (0, import_react.useRef)(null);
	const labelRef = (0, import_react.useRef)(null);
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: fine)").matches) return;
		setEnabled(true);
		document.documentElement.classList.add("hide-cursor");
		let mx = window.innerWidth / 2;
		let my = window.innerHeight / 2;
		let rx = mx;
		let ry = my;
		let scale = 1;
		let target = 1;
		let raf = 0;
		let label = "";
		const move = (e) => {
			mx = e.clientX;
			my = e.clientY;
			const hit = e.target?.closest("a,button,[data-cursor-label],[data-cursor-grow],input,textarea,select");
			const next = hit?.dataset["cursorLabel"] ?? "";
			target = hit ? next ? 4.6 : 2.4 : 1;
			if (next !== label) {
				label = next;
				if (labelRef.current) {
					labelRef.current.textContent = next;
					labelRef.current.style.opacity = next ? "1" : "0";
				}
			}
			if (dotRef.current) {
				dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
				dotRef.current.style.opacity = target > 1 ? "0" : "1";
			}
		};
		const tick = () => {
			rx += (mx - rx) * .16;
			ry += (my - ry) * .16;
			scale += (target - scale) * .12;
			if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%) scale(${scale})`;
			if (labelRef.current) labelRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%)`;
			raf = requestAnimationFrame(tick);
		};
		window.addEventListener("mousemove", move);
		raf = requestAnimationFrame(tick);
		return () => {
			window.removeEventListener("mousemove", move);
			cancelAnimationFrame(raf);
			document.documentElement.classList.remove("hide-cursor");
		};
	}, []);
	if (!enabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 z-[100] hidden md:block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: ringRef,
				className: "bg-brand absolute left-0 top-0 h-8 w-8 rounded-full opacity-30 mix-blend-multiply transition-opacity"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				ref: labelRef,
				className: "absolute left-0 top-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink opacity-0 transition-opacity duration-200"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: dotRef,
				className: "absolute left-0 top-0 h-2 w-2 rounded-full bg-foreground transition-opacity duration-200"
			})
		]
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "display-xl text-gradient text-7xl",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/",
						className: "bg-ink inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				error?.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 rounded-lg bg-destructive/10 p-2 text-xs font-mono text-destructive",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "bg-ink inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-ink-foreground",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$20 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: `${site.name} — ${site.tagline}` },
			{
				name: "description",
				content: "Pixelwright is a digital design and development studio building websites, e-commerce, SaaS products and AI automation."
			},
			{
				name: "author",
				content: site.name
			},
			{
				name: "google-site-verification",
				content: "jeWFAVQi7kz9JS2WXf8eMeGrxl8WndF1yKBpqFg2hDY"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/pixelwright.png",
				type: "image/png"
			},
			{
				rel: "icon",
				href: "/pixelwright.svg",
				type: "image/svg+xml"
			},
			{
				rel: "shortcut icon",
				href: "/pixelwright.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/pixelwright.png"
			},
			{
				rel: "alternate icon",
				href: "/pixelwright.ico",
				type: "image/x-icon"
			},
			{
				rel: "manifest",
				href: "/site.webmanifest"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "google-site-verification",
				content: "jeWFAVQi7kz9JS2WXf8eMeGrxl8WndF1yKBpqFg2hDY"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Pixelwright — Digital design & development agency" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "icon",
				type: "image/png",
				href: "/pixelwright.png"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "icon",
				type: "image/svg+xml",
				href: "/pixelwright.svg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "shortcut icon",
				type: "image/png",
				href: "/pixelwright.png"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "apple-touch-icon",
				href: "/pixelwright.png"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$20.useRouteContext();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const bare = pathname.startsWith("/admin") || pathname.startsWith("/auth");
	(0, import_react.useEffect)(() => {
		try {
			document.querySelectorAll("link[rel*='icon']").forEach((el) => el.remove());
			const pngIcon = document.createElement("link");
			pngIcon.rel = "icon";
			pngIcon.type = "image/png";
			pngIcon.href = "/pixelwright.png";
			document.head.appendChild(pngIcon);
			const shortcutIcon = document.createElement("link");
			shortcutIcon.rel = "shortcut icon";
			shortcutIcon.href = "/pixelwright.png";
			document.head.appendChild(shortcutIcon);
			const appleIcon = document.createElement("link");
			appleIcon.rel = "apple-touch-icon";
			appleIcon.href = "/pixelwright.png";
			document.head.appendChild(appleIcon);
		} catch {}
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
			!bare && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTransition, { routeKey: pathname }),
			!bare && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			!bare && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })
		]
	});
}
var $$splitComponentImporter$16 = () => import("./routes-B0GFuAH-.mjs");
var Route$19 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: `${site.name} — ${site.tagline}` },
		{
			name: "description",
			content: "We design and build websites, e-commerce stores, SaaS products and AI automation for companies ready to move beyond the ordinary."
		},
		{
			property: "og:title",
			content: `${site.name} — ${site.tagline}`
		},
		{
			property: "og:description",
			content: "Websites, e-commerce, SaaS and automation built by a small senior team."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
/** Auto-cycling showreel like the reference video: scenes crossfade with a slow zoom. */
/** Scroll-linked fan-to-grid sequence matched to the supplied client animation. */
var $$splitComponentImporter$15 = () => import("./about-Cp65WSdG.mjs");
var Route$18 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: `About — ${site.name}` },
		{
			name: "description",
			content: `${site.name} is a global remote studio designing and building websites, SaaS products and automation systems.`
		},
		{
			property: "og:title",
			content: `About — ${site.name}`
		},
		{
			property: "og:description",
			content: "A global remote studio obsessed with craft and outcomes."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./admin-CyEWKsGc.mjs");
var Route$17 = createFileRoute("/admin")({
	head: () => ({ meta: [
		{ title: `Studio — ${site.name} admin` },
		{
			name: "description",
			content: `Manage ${site.name} blog posts, projects and leads.`
		},
		{
			name: "robots",
			content: "noindex"
		},
		{
			property: "og:title",
			content: `Studio — ${site.name} admin`
		},
		{
			property: "og:description",
			content: "Internal content studio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./auth-B5U9Sryu.mjs");
var Route$16 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: `Sign in — ${site.name} studio` },
		{
			name: "description",
			content: `Sign in to the ${site.name} content studio to manage posts and projects.`
		},
		{
			name: "robots",
			content: "noindex"
		},
		{
			property: "og:title",
			content: `Sign in — ${site.name} studio`
		},
		{
			property: "og:description",
			content: `Studio access for the ${site.name} team.`
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./contact-B_W81zr2.mjs");
var Route$15 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: `Contact — ${site.name}` },
		{
			name: "description",
			content: "Tell us about your project — websites, e-commerce, SaaS or automation. We reply within a day."
		},
		{
			property: "og:title",
			content: `Contact — ${site.name}`
		},
		{
			property: "og:description",
			content: "Hey! Tell us all the things about your project."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./our-work-Blx7sDNn.mjs");
var Route$14 = createFileRoute("/our-work")({
	head: () => ({ meta: [
		{ title: `Our work — ${site.name}` },
		{
			name: "description",
			content: `Selected websites, e-commerce stores, SaaS products and automation systems built by ${site.name}.`
		},
		{
			property: "og:title",
			content: `Our work — ${site.name}`
		},
		{
			property: "og:description",
			content: "A selection of projects across web, commerce, SaaS and AI."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./admin.index-Ccndg_h6.mjs");
var Route$13 = createFileRoute("/admin/")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./admin.analytics-DgMSebY_.mjs");
var Route$12 = createFileRoute("/admin/analytics")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./admin.leads-FPlHEFNc.mjs");
var Route$11 = createFileRoute("/admin/leads")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./blog.index-DYJngc1R.mjs");
var Route$10 = createFileRoute("/blog/")({
	head: () => ({ meta: [
		{ title: `Blog — ${site.name}` },
		{
			name: "description",
			content: `Design cases, development notes and automation playbooks from the ${site.name} studio.`
		},
		{
			property: "og:title",
			content: `Blog — ${site.name}`
		},
		{
			property: "og:description",
			content: "Design cases, dev notes and automation playbooks."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./blog._slug-C7T7rWfk.mjs");
var Route$9 = createFileRoute("/blog/$slug")({
	loader: async ({ params }) => {
		const post = await fetchPostBySlug(params.slug);
		if (!post || post.status !== "published") throw notFound();
		return { post };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: `Article unavailable — ${site.name}` }, {
			name: "robots",
			content: "noindex"
		}] };
		const { post } = loaderData;
		const meta = [
			{ title: `${post.title} — ${site.name}` },
			{
				name: "description",
				content: (post.excerpt ?? post.title).slice(0, 155)
			},
			{
				property: "og:title",
				content: post.title
			},
			{
				property: "og:description",
				content: (post.excerpt ?? post.title).slice(0, 155)
			},
			{
				property: "article:published_time",
				content: post.published_at ?? post.created_at
			}
		];
		if (post.cover_url?.startsWith("https://")) meta.push({
			property: "og:image",
			content: post.cover_url
		}, {
			name: "twitter:image",
			content: post.cover_url
		});
		return { meta };
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./services.index-CfSvE3eq.mjs");
var Route$8 = createFileRoute("/services/")({
	head: () => ({ meta: [
		{ title: `Services — ${site.name}` },
		{
			name: "description",
			content: "Website build, e-commerce, SaaS development and automation including Facebook, WhatsApp, YouTube and AI assistants."
		},
		{
			property: "og:title",
			content: `Services — ${site.name}`
		},
		{
			property: "og:description",
			content: "Websites, commerce, SaaS and automation services."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./services._slug-DuaPI3gG.mjs");
var Route$7 = createFileRoute("/services/$slug")({
	loader: ({ params }) => {
		const service = serviceBySlug(params.slug);
		if (!service) throw notFound();
		return { service };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: `Service not found — ${site.name}` }, {
			name: "robots",
			content: "noindex"
		}] };
		const { service } = loaderData;
		return { meta: [
			{ title: `${service.name} — ${site.name}` },
			{
				name: "description",
				content: service.intro.slice(0, 155)
			},
			{
				property: "og:title",
				content: `${service.name} — ${site.name}`
			},
			{
				property: "og:description",
				content: service.short
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./admin.posts.index-CQNHRswM.mjs");
var Route$6 = createFileRoute("/admin/posts/")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./admin.posts._id-CtSs4d7a.mjs");
var Route$5 = createFileRoute("/admin/posts/$id")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./admin.projects.index-865Ce1tC.mjs");
var Route$4 = createFileRoute("/admin/projects/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./admin.projects._id-CpzVOg91.mjs");
var Route$3 = createFileRoute("/admin/projects/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var SignupEmail = ({ siteName, siteUrl, recipient, confirmationUrl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["Confirm your email for ", siteName] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main$5,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container$5,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1$5,
						children: "Confirm your email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$5,
						children: [
							"Thanks for signing up for",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: siteUrl,
								style: link$2,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: siteName })
							}),
							"!"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$5,
						children: [
							"Please confirm your email address (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: `mailto:${recipient}`,
								style: link$2,
								children: recipient
							}),
							") by clicking the button below:"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						style: button$4,
						href: confirmationUrl,
						children: "Verify Email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer$5,
						children: "If you didn't create an account, you can safely ignore this email."
					})
				]
			})
		})
	]
});
var main$5 = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container$5 = { padding: "20px 25px" };
var h1$5 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text$5 = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var link$2 = {
	color: "inherit",
	textDecoration: "underline"
};
var button$4 = {
	backgroundColor: "#000000",
	color: "#ffffff",
	fontSize: "14px",
	borderRadius: "8px",
	padding: "12px 20px",
	textDecoration: "none"
};
var footer$5 = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var InviteEmail = ({ siteName, siteUrl, confirmationUrl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["You've been invited to join ", siteName] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main$4,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container$4,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1$4,
						children: "You've been invited"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$4,
						children: [
							"You've been invited to join",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: siteUrl,
								style: link$1,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: siteName })
							}),
							". Click the button below to accept the invitation and create your account."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						style: button$3,
						href: confirmationUrl,
						children: "Accept Invitation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer$4,
						children: "If you weren't expecting this invitation, you can safely ignore this email."
					})
				]
			})
		})
	]
});
var main$4 = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container$4 = { padding: "20px 25px" };
var h1$4 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text$4 = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var link$1 = {
	color: "inherit",
	textDecoration: "underline"
};
var button$3 = {
	backgroundColor: "#000000",
	color: "#ffffff",
	fontSize: "14px",
	borderRadius: "8px",
	padding: "12px 20px",
	textDecoration: "none"
};
var footer$4 = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var MagicLinkEmail = ({ siteName, confirmationUrl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["Your login link for ", siteName] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main$3,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container$3,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1$3,
						children: "Your login link"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$3,
						children: [
							"Click the button below to log in to ",
							siteName,
							". This link will expire shortly."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						style: button$2,
						href: confirmationUrl,
						children: "Log In"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer$3,
						children: "If you didn't request this link, you can safely ignore this email."
					})
				]
			})
		})
	]
});
var main$3 = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container$3 = { padding: "20px 25px" };
var h1$3 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text$3 = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var button$2 = {
	backgroundColor: "#000000",
	color: "#ffffff",
	fontSize: "14px",
	borderRadius: "8px",
	padding: "12px 20px",
	textDecoration: "none"
};
var footer$3 = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var RecoveryEmail = ({ siteName, confirmationUrl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["Reset your password for ", siteName] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main$2,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container$2,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1$2,
						children: "Reset your password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$2,
						children: [
							"We received a request to reset your password for ",
							siteName,
							". Click the button below to choose a new password."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						style: button$1,
						href: confirmationUrl,
						children: "Reset Password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer$2,
						children: "If you didn't request a password reset, you can safely ignore this email. Your password will not be changed."
					})
				]
			})
		})
	]
});
var main$2 = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container$2 = { padding: "20px 25px" };
var h1$2 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text$2 = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var button$1 = {
	backgroundColor: "#000000",
	color: "#ffffff",
	fontSize: "14px",
	borderRadius: "8px",
	padding: "12px 20px",
	textDecoration: "none"
};
var footer$2 = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var EmailChangeEmail = ({ siteName, oldEmail, newEmail, confirmationUrl }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["Confirm your email change for ", siteName] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main$1,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container$1,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1$1,
						children: "Confirm your email change"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: text$1,
						children: [
							"You requested to change your email address for ",
							siteName,
							" from",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: `mailto:${oldEmail}`,
								style: link,
								children: oldEmail
							}),
							" ",
							"to",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								href: `mailto:${newEmail}`,
								style: link,
								children: newEmail
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: text$1,
						children: "Click the button below to confirm this change:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						style: button,
						href: confirmationUrl,
						children: "Confirm Email Change"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer$1,
						children: "If you didn't request this change, please secure your account immediately."
					})
				]
			})
		})
	]
});
var main$1 = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container$1 = { padding: "20px 25px" };
var h1$1 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text$1 = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var link = {
	color: "inherit",
	textDecoration: "underline"
};
var button = {
	backgroundColor: "#000000",
	color: "#ffffff",
	fontSize: "14px",
	borderRadius: "8px",
	padding: "12px 20px",
	textDecoration: "none"
};
var footer$1 = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var ReauthenticationEmail = ({ token }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, { children: "Your verification code" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1,
						children: "Confirm reauthentication"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: text,
						children: "Use the code below to confirm your identity:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: codeStyle,
						children: token
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: footer,
						children: "This code will expire shortly. If you didn't request this, you can safely ignore this email."
					})
				]
			})
		})
	]
});
var main = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container = { padding: "20px 25px" };
var h1 = {
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 20px"
};
var text = {
	fontSize: "14px",
	color: "#55575d",
	lineHeight: "1.5",
	margin: "0 0 25px"
};
var codeStyle = {
	fontFamily: "Courier, monospace",
	fontSize: "22px",
	fontWeight: "bold",
	color: "#000000",
	margin: "0 0 30px"
};
var footer = {
	fontSize: "12px",
	color: "#999999",
	margin: "30px 0 0"
};
var EMAIL_TEMPLATES = {
	signup: SignupEmail,
	invite: InviteEmail,
	magiclink: MagicLinkEmail,
	recovery: RecoveryEmail,
	email_change: EmailChangeEmail,
	reauthentication: ReauthenticationEmail
};
var SITE_NAME$1 = "Pixelwright";
var SAMPLE_PROJECT_URL = "https://7eaf50bc-01ca-426f-9aea-ba62c9dc8c85.lovableproject.com";
var SAMPLE_EMAIL = "user@example.test";
var SAMPLE_DATA = {
	signup: {
		siteName: SITE_NAME$1,
		siteUrl: SAMPLE_PROJECT_URL,
		recipient: SAMPLE_EMAIL,
		confirmationUrl: SAMPLE_PROJECT_URL
	},
	magiclink: {
		siteName: SITE_NAME$1,
		confirmationUrl: SAMPLE_PROJECT_URL
	},
	recovery: {
		siteName: SITE_NAME$1,
		confirmationUrl: SAMPLE_PROJECT_URL
	},
	invite: {
		siteName: SITE_NAME$1,
		siteUrl: SAMPLE_PROJECT_URL,
		confirmationUrl: SAMPLE_PROJECT_URL
	},
	email_change: {
		siteName: SITE_NAME$1,
		oldEmail: SAMPLE_EMAIL,
		email: SAMPLE_EMAIL,
		newEmail: SAMPLE_EMAIL,
		confirmationUrl: SAMPLE_PROJECT_URL
	},
	reauthentication: { token: "123456" }
};
var Route$2 = createFileRoute("/lovable/email/auth/preview")({ server: { handlers: { POST: async ({ request }) => {
	const apiKey = process.env["LOVABLE_API_KEY"];
	if (!apiKey) return Response.json({ error: "Server configuration error" }, { status: 500 });
	const authHeader = request.headers.get("Authorization");
	if (!authHeader || authHeader !== `Bearer ${apiKey}`) return Response.json({ error: "Unauthorized" }, { status: 401 });
	let type;
	try {
		type = (await request.json()).type;
	} catch {
		return Response.json({ error: "Invalid JSON in request body" }, { status: 400 });
	}
	const EmailTemplate = EMAIL_TEMPLATES[type];
	if (!EmailTemplate) return Response.json({ error: `Unknown email type: ${type}` }, { status: 400 });
	const sampleData = SAMPLE_DATA[type] || {};
	const html = await render(import_react.createElement(EmailTemplate, sampleData));
	return new Response(html, {
		status: 200,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
} } } });
var SITE_NAME = "Pixelwright";
var SENDER_DOMAIN = "notify.digitalgoodsmart.xyz";
var ROOT_DOMAIN = "digitalgoodsmart.xyz";
var FROM_DOMAIN = "notify.digitalgoodsmart.xyz";
var SITE_URL = `https://${ROOT_DOMAIN}`;
var handler = createAuthEmailHandler({
	apiKey: process.env["LOVABLE_API_KEY"],
	from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
	senderDomain: SENDER_DOMAIN,
	sendUrl: process.env["LOVABLE_SEND_URL"],
	emails: {
		signup: {
			subject: "Confirm your email",
			render: (data) => import_react.createElement(SignupEmail, {
				siteName: SITE_NAME,
				siteUrl: SITE_URL,
				recipient: data.email,
				confirmationUrl: data.url
			})
		},
		invite: {
			subject: "You've been invited",
			render: (data) => import_react.createElement(InviteEmail, {
				siteName: SITE_NAME,
				siteUrl: SITE_URL,
				confirmationUrl: data.url
			})
		},
		magiclink: {
			subject: "Your login link",
			render: (data) => import_react.createElement(MagicLinkEmail, {
				siteName: SITE_NAME,
				confirmationUrl: data.url
			})
		},
		recovery: {
			subject: "Reset your password",
			render: (data) => import_react.createElement(RecoveryEmail, {
				siteName: SITE_NAME,
				confirmationUrl: data.url
			})
		},
		email_change: {
			subject: "Confirm your new email",
			render: (data) => import_react.createElement(EmailChangeEmail, {
				siteName: SITE_NAME,
				oldEmail: data.old_email ?? "",
				email: data.email,
				newEmail: data.new_email ?? "",
				confirmationUrl: data.url
			})
		},
		reauthentication: {
			subject: "Your verification code",
			render: (data) => import_react.createElement(ReauthenticationEmail, { token: data.token ?? "" })
		}
	}
});
var Route$1 = createFileRoute("/lovable/email/auth/webhook")({ server: { handlers: { POST: ({ request }) => handler(request) } } });
var Route = createFileRoute("/lovable/email/transactional/preview")({ server: { handlers: { POST: async ({ request }) => {
	const apiKey = process.env["LOVABLE_API_KEY"];
	if (!apiKey) return Response.json({ error: "Server configuration error" }, { status: 500 });
	if (request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") !== apiKey) return Response.json({ error: "Unauthorized" }, { status: 401 });
	const templateNames = Object.keys(TEMPLATES);
	const results = [];
	for (const name of templateNames) {
		const entry = TEMPLATES[name];
		if (!entry) continue;
		const displayName = entry.displayName || name;
		if (!entry.previewData) {
			results.push({
				templateName: name,
				displayName,
				subject: "",
				html: "",
				status: "preview_data_required"
			});
			continue;
		}
		try {
			const html = await render(import_react.createElement(entry.component, entry.previewData));
			const resolvedSubject = typeof entry.subject === "function" ? entry.subject(entry.previewData) : entry.subject;
			results.push({
				templateName: name,
				displayName,
				subject: resolvedSubject,
				html,
				status: "ready"
			});
		} catch (err) {
			console.error("Failed to render template for preview", {
				template: name,
				error: err
			});
			results.push({
				templateName: name,
				displayName,
				subject: "",
				html: "",
				status: "render_failed",
				errorMessage: err instanceof Error ? err.message : String(err)
			});
		}
	}
	return Response.json({ templates: results });
} } } });
var IndexRoute = Route$19.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$20
});
var AboutRoute = Route$18.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$20
});
var AdminRoute = Route$17.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$20
});
var AuthRoute = Route$16.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$20
});
var ContactRoute = Route$15.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$20
});
var OurWorkRoute = Route$14.update({
	id: "/our-work",
	path: "/our-work",
	getParentRoute: () => Route$20
});
var AdminIndexRoute = Route$13.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminAnalyticsRoute = Route$12.update({
	id: "/analytics",
	path: "/analytics",
	getParentRoute: () => AdminRoute
});
var AdminLeadsRoute = Route$11.update({
	id: "/leads",
	path: "/leads",
	getParentRoute: () => AdminRoute
});
var BlogIndexRoute = Route$10.update({
	id: "/blog/",
	path: "/blog/",
	getParentRoute: () => Route$20
});
var BlogSlugRoute = Route$9.update({
	id: "/blog/$slug",
	path: "/blog/$slug",
	getParentRoute: () => Route$20
});
var ServicesIndexRoute = Route$8.update({
	id: "/services/",
	path: "/services/",
	getParentRoute: () => Route$20
});
var ServicesSlugRoute = Route$7.update({
	id: "/services/$slug",
	path: "/services/$slug",
	getParentRoute: () => Route$20
});
var AdminPostsIndexRoute = Route$6.update({
	id: "/posts/",
	path: "/posts/",
	getParentRoute: () => AdminRoute
});
var AdminPostsIdRoute = Route$5.update({
	id: "/posts/$id",
	path: "/posts/$id",
	getParentRoute: () => AdminRoute
});
var AdminProjectsIndexRoute = Route$4.update({
	id: "/projects/",
	path: "/projects/",
	getParentRoute: () => AdminRoute
});
var AdminProjectsIdRoute = Route$3.update({
	id: "/projects/$id",
	path: "/projects/$id",
	getParentRoute: () => AdminRoute
});
var LovableEmailAuthPreviewRoute = Route$2.update({
	id: "/lovable/email/auth/preview",
	path: "/lovable/email/auth/preview",
	getParentRoute: () => Route$20
});
var LovableEmailAuthWebhookRoute = Route$1.update({
	id: "/lovable/email/auth/webhook",
	path: "/lovable/email/auth/webhook",
	getParentRoute: () => Route$20
});
var LovableEmailTransactionalPreviewRoute = Route.update({
	id: "/lovable/email/transactional/preview",
	path: "/lovable/email/transactional/preview",
	getParentRoute: () => Route$20
});
var AdminRouteChildren = {
	AdminAnalyticsRoute,
	AdminLeadsRoute,
	AdminIndexRoute,
	AdminPostsIdRoute,
	AdminProjectsIdRoute,
	AdminPostsIndexRoute,
	AdminProjectsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AdminRoute: AdminRoute._addFileChildren(AdminRouteChildren),
	AuthRoute,
	ContactRoute,
	OurWorkRoute,
	BlogSlugRoute,
	ServicesSlugRoute,
	BlogIndexRoute,
	ServicesIndexRoute,
	LovableEmailAuthPreviewRoute,
	LovableEmailAuthWebhookRoute,
	LovableEmailTransactionalPreviewRoute
};
var routeTree = Route$20._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { Route$9 as a, MaskReveal as c, Magnetic as d, Parallax as f, Route$7 as i, Reveal as l, Logo as m, Route$3 as n, Blobs as o, Tilt as p, Route$5 as r, Chars as s, router_exports as t, Words as u };
