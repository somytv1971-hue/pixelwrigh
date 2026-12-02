import { t as supabase } from "./client-Cw2NLz6L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/content-BKHdZrJ1.js
var slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 80);
var readingTime = (markdown) => Math.max(1, Math.round(markdown.trim().split(/\s+/).filter(Boolean).length / 200));
var formatDate = (value) => value ? new Date(value).toLocaleDateString("en-US", {
	year: "numeric",
	month: "short",
	day: "numeric"
}) : "";
async function fetchPublishedPosts(limit) {
	try {
		let query = supabase.from("posts").select("*").eq("status", "published").order("published_at", {
			ascending: false,
			nullsFirst: false
		});
		if (limit) query = query.limit(limit);
		const { data, error } = await query;
		if (error) {
			console.warn("[content] fetchPublishedPosts error:", error.message);
			return [];
		}
		return data ?? [];
	} catch (err) {
		console.warn("[content] fetchPublishedPosts caught error:", err);
		return [];
	}
}
async function fetchPostBySlug(slug) {
	try {
		const { data, error } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
		if (error) {
			console.warn("[content] fetchPostBySlug error:", error.message);
			return null;
		}
		return data;
	} catch (err) {
		console.warn("[content] fetchPostBySlug caught error:", err);
		return null;
	}
}
async function fetchProjects(serviceSlug) {
	try {
		let query = supabase.from("projects").select("*").eq("status", "published").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
		if (serviceSlug) query = query.eq("service_slug", serviceSlug);
		const { data, error } = await query;
		if (error) {
			console.warn("[content] fetchProjects error:", error.message);
			return [];
		}
		return data ?? [];
	} catch (err) {
		console.warn("[content] fetchProjects caught error:", err);
		return [];
	}
}
async function uploadMedia(file) {
	const ext = file.name.split(".").pop() ?? "png";
	const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
	const { error } = await supabase.storage.from("media").upload(path, file, { upsert: false });
	if (error) throw error;
	const { data, error: signError } = await supabase.storage.from("media").createSignedUrl(path, 31536e4);
	if (signError) throw signError;
	return data.signedUrl;
}
//#endregion
export { readingTime as a, formatDate as i, fetchProjects as n, slugify as o, fetchPublishedPosts as r, uploadMedia as s, fetchPostBySlug as t };
