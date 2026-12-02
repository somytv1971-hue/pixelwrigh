import "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as Body } from "../_libs/react+react-email__body.mjs";
import { t as Container } from "../_libs/react-email__container.mjs";
import { t as Head } from "../_libs/react-email__head.mjs";
import { t as Heading } from "../_libs/react-email__heading.mjs";
import { t as Hr } from "../_libs/react-email__hr.mjs";
import { t as Html } from "../_libs/react-email__html.mjs";
import { t as Link } from "../_libs/react-email__link.mjs";
import { t as Preview } from "../_libs/react-email__preview.mjs";
import { t as Section } from "../_libs/react-email__section.mjs";
import { t as Text } from "../_libs/react-email__text.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var site = {
	name: "Pixelwright",
	tagline: "Digital design & development agency",
	email: "",
	phone: "",
	meetingUrl: "https://calendly.com/rjrisuan/30min",
	office: "Global Remote Team | Available across US, UK & Australian Timezones",
	officeLabel: "GLOBAL REACH",
	year: 2026,
	socials: [
		{
			label: "Facebook",
			href: "https://www.facebook.com/profile.php?id=61593384363062"
		},
		{
			label: "Instagram",
			href: "https://www.instagram.com/pixel_wright/"
		},
		{
			label: "Twitter",
			href: "https://x.com/MdRisuan"
		},
		{
			label: "LinkedIn",
			href: "https://linkedin.com"
		}
	]
};
var services = [
	{
		slug: "website-build",
		name: "Website Build",
		short: "Marketing sites & platforms built to convert.",
		headline: "Websites that feel engineered, not templated",
		intro: "From positioning and copy structure to design systems and performant front-end code, we build marketing sites that load instantly and read beautifully on every screen.",
		deliverables: [
			"Brand-led UI design system",
			"Responsive, accessible front-end",
			"CMS-driven pages & blog",
			"Core Web Vitals tuning",
			"On-page SEO foundation"
		]
	},
	{
		slug: "ecommerce-website-build",
		name: "E-commerce Website Build",
		short: "Storefronts engineered around checkout.",
		headline: "Stores designed for the second purchase",
		intro: "Product discovery, merchandising, and a checkout flow with as little friction as physically possible — wired into the payment and inventory stack you already use.",
		deliverables: [
			"Catalog & product page architecture",
			"Cart and one-page checkout UX",
			"Payments & shipping integration",
			"Abandoned cart automation",
			"Analytics and conversion tracking"
		]
	},
	{
		slug: "saas-build",
		name: "SaaS Build",
		short: "Product UI, auth, billing, dashboards.",
		headline: "From idea to a product people pay for",
		intro: "We ship SaaS foundations: authentication, roles, billing, dashboards and the design system that keeps every future screen consistent.",
		deliverables: [
			"Product design & prototyping",
			"Auth, roles and permissions",
			"Subscription billing",
			"Admin & analytics dashboards",
			"Scalable database schema"
		]
	},
	{
		slug: "automation",
		name: "Automation",
		short: "Workflows and AI that run without you.",
		headline: "Let the boring parts run themselves",
		intro: "We connect your channels, CRM and AI models into workflows that reply, qualify, publish and report — around the clock.",
		deliverables: [
			"Workflow mapping & audit",
			"Channel integrations",
			"AI response layer",
			"Dashboards & alerting",
			"Handover documentation"
		]
	},
	{
		slug: "facebook-automation",
		name: "Facebook Automation",
		parent: "automation",
		short: "Comment, inbox and ad-lead automation.",
		headline: "Facebook that answers in seconds",
		intro: "Auto-replies for comments and Messenger, lead capture from ads straight into your CRM, and reporting that shows what actually converts.",
		deliverables: [
			"Messenger flows & quick replies",
			"Comment auto-response rules",
			"Lead-ad to CRM sync",
			"Broadcast & re-engagement",
			"Performance reporting"
		]
	},
	{
		slug: "whatsapp-automation",
		name: "WhatsApp Automation",
		parent: "automation",
		short: "Cloud API flows, catalogs and support bots.",
		headline: "WhatsApp as your fastest sales channel",
		intro: "Official Cloud API setup, template messages, order updates and an AI support agent that escalates to a human at the right moment.",
		deliverables: [
			"Cloud API onboarding",
			"Template & flow design",
			"Order and delivery updates",
			"AI support agent",
			"Team inbox & routing"
		]
	},
	{
		slug: "youtube-automation",
		name: "YouTube Automation",
		parent: "automation",
		short: "Publishing pipelines, SEO and repurposing.",
		headline: "A channel that publishes on rails",
		intro: "Scripting assistance, upload pipelines, metadata and thumbnail workflows, plus automatic repurposing into shorts and posts.",
		deliverables: [
			"Content pipeline setup",
			"Title, tag & description SEO",
			"Thumbnail workflow",
			"Shorts repurposing",
			"Analytics digest"
		]
	},
	{
		slug: "ai-assistant",
		name: "AI Assistant",
		parent: "automation",
		short: "Custom assistants trained on your business.",
		headline: "An assistant that knows your business",
		intro: "Retrieval over your own documents, tool access to your systems, and guardrails so answers stay accurate and on-brand.",
		deliverables: [
			"Knowledge base ingestion",
			"Retrieval-augmented answers",
			"Tool & API actions",
			"Escalation & guardrails",
			"Usage analytics"
		]
	}
];
var serviceBySlug = (slug) => services.find((s) => s.slug === slug);
var automationChildren = services.filter((s) => s.parent === "automation");
var topServices = services.filter((s) => !s.parent);
var interests = [
	"Site from scratch",
	"E-commerce",
	"SaaS product",
	"UX/UI design",
	"Automation",
	"AI assistant",
	"Branding"
];
var budgets = [
	"1-5k",
	"5-10k",
	"10-25k",
	"25-50k",
	"> 50k"
];
var faqs = [
	{
		q: "What does a typical website project look like?",
		a: "Discovery and positioning, then design directions, then build and QA. Most marketing sites run 3-6 weeks end to end, with a weekly demo so nothing is a surprise."
	},
	{
		q: "How do you price projects?",
		a: "Fixed scope, fixed price. After a short call we send a proposal with phases, deliverables and dates, so you always know what the next payment unlocks."
	},
	{
		q: "Can you work with our existing brand and stack?",
		a: "Yes. We extend existing design systems and integrate with the CRM, payment and analytics tools you already run."
	},
	{
		q: "Do you handle automation after launch?",
		a: "We do. Most clients continue on a monthly retainer covering automation, content pipelines and iterative improvements."
	},
	{
		q: "Who owns the code and design files?",
		a: "You do, completely, from the first commit. Everything is handed over with documentation."
	}
];
var processSteps = [
	{
		n: "01",
		t: "Discover",
		d: "Goals, audience, competitors and the one metric that matters."
	},
	{
		n: "02",
		t: "Design",
		d: "Directions, then a full design system your team can grow into."
	},
	{
		n: "03",
		t: "Build",
		d: "Clean, fast, accessible code with weekly demos."
	},
	{
		n: "04",
		t: "Automate",
		d: "Wire in AI and workflows so the site keeps working after launch."
	}
];
var testimonials = [
	{
		quote: "Pixelwright completed a rebranding of our company website. The quality of the team's work exceeded my expectations, and since completion we have won a number of awards.",
		client: "Zelt",
		role: "HR platform"
	},
	{
		quote: "We worked with the Pixelwright team over a several month project on a complete website rehaul, that included new copy, design, and code. Several things stood out in our interaction.",
		client: "LoanPro",
		role: "Modern credit platform"
	},
	{
		quote: "Pixelwright was engaged in developing our website and additional marketing materials, including theming and various creative assignments. Their efforts were highly satisfactory.",
		client: "Potion",
		role: "Video personalisation"
	},
	{
		quote: "They moved faster than our in-house team and still shipped the most polished product surface we've ever launched. The handover documentation alone was worth it.",
		client: "Northwind",
		role: "Logistics SaaS"
	}
];
var clientStats = [
	{
		value: "15+",
		label: "Years of experience"
	},
	{
		value: "Awarded",
		label: "Recognized by leading design awards"
	},
	{
		value: "300+",
		label: "Projects delivered worldwide"
	}
];
var whyCopy = "For over 15 years, we've been helping startups, scale-ups and global companies transform ambitious ideas into successful digital products. Our work has earned international recognition, but what matters most to us is building long-term partnerships and delivering measurable business value.";
var Email = ({ name, email, message, interests, budget, submittedAt }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, { children: `New enquiry from ${name || "a visitor"}` }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: eyebrow,
						children: [site.name, " · New enquiry"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Heading, {
						style: heading,
						children: [name || "A visitor", " wants to talk"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						style: card,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
								style: row,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: label,
										children: "Name"
									}),
									" ",
									name || "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
								style: row,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: label,
										children: "Email"
									}),
									" ",
									email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										href: `mailto:${email}`,
										style: link,
										children: email
									}) : "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
								style: row,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: label,
										children: "Interested in"
									}),
									" ",
									interests && interests.length ? interests.join(", ") : "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
								style: row,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: label,
										children: "Budget"
									}),
									" ",
									budget || "—"
								]
							}),
							submittedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
								style: row,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: label,
										children: "Received"
									}),
									" ",
									submittedAt
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: label,
						children: "Project details"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: body,
						children: message || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hr, { style: hr }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
						style: footer,
						children: [
							"Reply directly to this email to answer ",
							name || "them",
							". All enquiries are also stored in your admin Leads inbox."
						]
					})
				]
			})
		})
	]
});
var template = {
	component: Email,
	subject: (data) => `New enquiry from ${data["name"] || "your website"}`,
	displayName: "New lead notification",
	to: site.email,
	previewData: {
		name: "Jane Doe",
		email: "jane@company.com",
		interests: ["Site from scratch", "UX/UI design"],
		budget: "$10k – $25k",
		message: "We need a new marketing site before our Series A launch.",
		submittedAt: "Aug 14, 2026"
	}
};
var main = {
	backgroundColor: "#ffffff",
	fontFamily: "Helvetica, Arial, sans-serif"
};
var container = {
	padding: "32px 28px",
	maxWidth: "560px"
};
var eyebrow = {
	fontSize: "12px",
	letterSpacing: "0.16em",
	textTransform: "uppercase",
	color: "#7c3aed",
	margin: "0 0 8px",
	fontWeight: 700
};
var heading = {
	fontSize: "26px",
	lineHeight: "1.25",
	color: "#0b0b12",
	margin: "0 0 20px"
};
var card = {
	backgroundColor: "#f6f4ff",
	borderRadius: "16px",
	padding: "18px 20px",
	margin: "0 0 20px"
};
var row = {
	fontSize: "14px",
	color: "#0b0b12",
	margin: "0 0 8px"
};
var label = {
	fontSize: "12px",
	textTransform: "uppercase",
	letterSpacing: "0.1em",
	color: "#6b6b7b",
	fontWeight: 700
};
var body = {
	fontSize: "15px",
	lineHeight: "1.6",
	color: "#0b0b12",
	whiteSpace: "pre-wrap",
	margin: "6px 0 0"
};
var link = { color: "#7c3aed" };
var hr = {
	borderColor: "#e6e6ef",
	margin: "24px 0 16px"
};
var footer = {
	fontSize: "12px",
	color: "#6b6b7b",
	margin: 0
};
/**
* Template registry — maps template names to their React Email components.
* Import and register new templates here after creating them in this directory.
*/
var TEMPLATES = { "lead-notification": template };
//#endregion
export { faqs as a, serviceBySlug as c, testimonials as d, topServices as f, clientStats as i, services as l, automationChildren as n, interests as o, whyCopy as p, budgets as r, processSteps as s, TEMPLATES as t, site as u };
