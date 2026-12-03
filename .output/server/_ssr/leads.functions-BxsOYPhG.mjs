import { n as createServerFn, r as TSS_SERVER_FUNCTION } from "./server-rGRrhzU4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/leads.functions-BxsOYPhG.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var submitLead_createServerFn_handler = createServerRpc({
	id: "e211e8c27eee0a1053129b7769a37cb2e31b3dc869a84a1c647eee19cfb57993",
	name: "submitLead",
	filename: "src/lib/leads.functions.ts"
}, (opts) => submitLead.__executeServer(opts));
var submitLead = createServerFn({ method: "POST" }).validator((data) => {
	const raw = data ?? {};
	const name = String(raw["name"] ?? "").trim().slice(0, 120);
	const email = String(raw["email"] ?? "").trim().slice(0, 200);
	const message = String(raw["message"] ?? "").trim().slice(0, 4e3);
	const budget = raw["budget"] ? String(raw["budget"]).slice(0, 60) : null;
	const interests = Array.isArray(raw["interests"]) ? raw["interests"].map((i) => String(i).slice(0, 80)).slice(0, 20) : [];
	if (!name || !message) throw new Error("Name and project details are required.");
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("A valid email is required.");
	return {
		name,
		email,
		message,
		budget,
		interests
	};
}).handler(submitLead_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-BWh6WNiz.mjs");
	const { data: inserted, error } = await supabaseAdmin.from("leads").insert({
		name: data.name,
		email: data.email,
		message: data.message,
		budget: data.budget,
		interests: data.interests
	}).select("id, created_at").single();
	if (error) throw new Error(error.message);
	try {
		const { sendTemplateEmail } = await import("./send-email-DN6Kn1Fk.mjs");
		await sendTemplateEmail("lead-notification", "", {
			idempotencyKey: `lead-notification-${inserted.id}`,
			replyTo: data.email,
			templateData: {
				name: data.name,
				email: data.email,
				message: data.message,
				budget: data.budget,
				interests: data.interests,
				submittedAt: new Date(inserted.created_at).toUTCString()
			}
		});
	} catch (err) {
		console.error("[leads] notification email failed", err);
	}
	return { ok: true };
});
//#endregion
export { submitLead_createServerFn_handler };
