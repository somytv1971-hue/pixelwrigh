import { i as __toESM } from "../_runtime.mjs";
import { r as require_react } from "../_libs/react+react-email__body.mjs";
import { t as supabase } from "./client-Cw2NLz6L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useAuth-JMp0HMzu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function useAuth() {
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		const checkRole = async (userId) => {
			if (!userId) {
				if (active) setIsAdmin(false);
				return;
			}
			const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
			if (active) setIsAdmin(Boolean(data));
		};
		const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
			if (!active) return;
			setSession(next);
			checkRole(next?.user?.id);
			setLoading(false);
		});
		supabase.auth.getSession().then(async ({ data }) => {
			if (!active) return;
			setSession(data.session);
			await checkRole(data.session?.user?.id);
			setLoading(false);
		});
		return () => {
			active = false;
			sub.subscription.unsubscribe();
		};
	}, []);
	return {
		session,
		user: session?.user ?? null,
		isAdmin,
		loading
	};
}
//#endregion
export { useAuth as t };
