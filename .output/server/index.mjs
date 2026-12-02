globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { a as toEventHandler, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/favicon.ico"
	},
	"/favicon-upload.svg": {
		"type": "image/svg+xml",
		"etag": "\"f83-SlMBgXgcif3gWhCQ9Jh1mn6e6r0\"",
		"mtime": "2026-08-31T17:12:58.456Z",
		"size": 3971,
		"path": "../public/favicon-upload.svg"
	},
	"/favicon.jpg": {
		"type": "image/jpeg",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/favicon.jpg"
	},
	"/pixelwright.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/pixelwright.ico"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"f83-SlMBgXgcif3gWhCQ9Jh1mn6e6r0\"",
		"mtime": "2026-08-31T17:12:50.124Z",
		"size": 3971,
		"path": "../public/favicon.svg"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/favicon.png"
	},
	"/manifest.json": {
		"type": "application/json",
		"etag": "\"212-tE8HKAJkBo0u6j9XpAOhYAymrJ0\"",
		"mtime": "2026-08-31T17:58:48.384Z",
		"size": 530,
		"path": "../public/manifest.json"
	},
	"/pixelwright.png": {
		"type": "image/png",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/pixelwright.png"
	},
	"/site.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"212-tE8HKAJkBo0u6j9XpAOhYAymrJ0\"",
		"mtime": "2026-08-31T17:58:41.526Z",
		"size": 530,
		"path": "../public/site.webmanifest"
	},
	"/assets/about-Fsy-ZGd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10aa-ON950BLy7vbJ+T8+J/UsBWag9TE\"",
		"mtime": "2026-09-03T07:05:47.734Z",
		"size": 4266,
		"path": "../public/assets/about-Fsy-ZGd7.js"
	},
	"/assets/admin-Dfft9lwr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df7-5s1C9Onk2NqaOFCgpEDvCShUKLA\"",
		"mtime": "2026-09-03T07:05:47.749Z",
		"size": 3575,
		"path": "../public/assets/admin-Dfft9lwr.js"
	},
	"/assets/admin.index-D4tKNluR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ed2-csA+cNDCK6PrL8Zggqnsvuj1RaM\"",
		"mtime": "2026-09-03T07:05:47.749Z",
		"size": 7890,
		"path": "../public/assets/admin.index-D4tKNluR.js"
	},
	"/assets/admin.analytics-DkbKLwon.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d483-W6P4kwv0BqpecagZ1CwItQ4Ve7Q\"",
		"mtime": "2026-09-03T07:05:47.749Z",
		"size": 54403,
		"path": "../public/assets/admin.analytics-DkbKLwon.js"
	},
	"/assets/admin.leads-CJ0uwapC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1647-1WumlQLaT59yTMujXCUif1JICNI\"",
		"mtime": "2026-09-03T07:05:47.763Z",
		"size": 5703,
		"path": "../public/assets/admin.leads-CJ0uwapC.js"
	},
	"/pixelwright-icon.png": {
		"type": "image/png",
		"etag": "\"f399-ok14CdT2ReoX8AGz+QvkLa/FuqI\"",
		"mtime": "2026-08-31T17:11:36.926Z",
		"size": 62361,
		"path": "../public/pixelwright-icon.png"
	},
	"/assets/admin.posts.index-TiinQNCx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"839-RcQSuDHYVOuM4KtX5wxD4I6WjvI\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 2105,
		"path": "../public/assets/admin.posts.index-TiinQNCx.js"
	},
	"/assets/admin.posts._id-Ba1u9g56.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e9-iXl9OMZiiivHXM54h9dEzbeeGd8\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 4585,
		"path": "../public/assets/admin.posts._id-Ba1u9g56.js"
	},
	"/assets/admin.projects.index-B8jr7Cik.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8fd-gqntb89piKOJxBvioaZ2FiATNX0\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 2301,
		"path": "../public/assets/admin.projects.index-B8jr7Cik.js"
	},
	"/assets/admin.projects._id-DcIKr1-A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137c-rHrBPGbsqrDGeHksRk+bTTHvEIo\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 4988,
		"path": "../public/assets/admin.projects._id-DcIKr1-A.js"
	},
	"/assets/analytics-B8vDNu8h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1267-y+VwwWXhfZVT3LIOe3bm3fGF6Bs\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 4711,
		"path": "../public/assets/analytics-B8vDNu8h.js"
	},
	"/assets/arrow-right-C6dg7slO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-XDQuQy/qRDd7+hSUkj1GLCiM+UA\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 165,
		"path": "../public/assets/arrow-right-C6dg7slO.js"
	},
	"/assets/auth-0FkVrvxE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a63-a5Ia+1ZOSUVhB7gZqgF5tCsl920\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 2659,
		"path": "../public/assets/auth-0FkVrvxE.js"
	},
	"/assets/AreaChart-vf8FfNYp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5b8ec-MM6pRaS8VkOGmZjtxzFZunnSQ4k\"",
		"mtime": "2026-09-03T07:05:47.715Z",
		"size": 375020,
		"path": "../public/assets/AreaChart-vf8FfNYp.js"
	},
	"/pixelwright.svg": {
		"type": "image/svg+xml",
		"etag": "\"f83-SlMBgXgcif3gWhCQ9Jh1mn6e6r0\"",
		"mtime": "2026-08-31T17:12:50.124Z",
		"size": 3971,
		"path": "../public/pixelwright.svg"
	},
	"/assets/blog.index-4pOiQ7S0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"637-AEslE+U8dNPpJyW73Fj4Ow9oWa8\"",
		"mtime": "2026-09-03T07:05:47.780Z",
		"size": 1591,
		"path": "../public/assets/blog.index-4pOiQ7S0.js"
	},
	"/assets/blog._slug-DPTba3m9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"808-mQgmWwziIrVMNSI4LUUV7vwoSiM\"",
		"mtime": "2026-09-03T07:05:47.764Z",
		"size": 2056,
		"path": "../public/assets/blog._slug-DPTba3m9.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-08-14T13:48:42.918Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/Cards-B9j7PWU-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf4-pQIuHHnFsBNyv6vchyOYeTo/Gk8\"",
		"mtime": "2026-09-03T07:05:47.715Z",
		"size": 3060,
		"path": "../public/assets/Cards-B9j7PWU-.js"
	},
	"/assets/chart-column-e5qoiM-B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fb-UcmmZiLT2FqNBCmrHro6MvCY6co\"",
		"mtime": "2026-09-03T07:05:47.780Z",
		"size": 251,
		"path": "../public/assets/chart-column-e5qoiM-B.js"
	},
	"/assets/client-DvAC9Otx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"333a7-BC85laOoFr0+SfFLp0C1+996jmM\"",
		"mtime": "2026-09-03T07:05:47.788Z",
		"size": 209831,
		"path": "../public/assets/client-DvAC9Otx.js"
	},
	"/assets/contact-B095ZQDG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"253e-qyZtQyk19mO67pl2BjD5+YOeu0k\"",
		"mtime": "2026-09-03T07:05:47.788Z",
		"size": 9534,
		"path": "../public/assets/contact-B095ZQDG.js"
	},
	"/assets/createLucideIcon-B2hy5iH6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"261e-W9CRGjsMMDOL4JqBDoHQQF+JxWk\"",
		"mtime": "2026-09-03T07:05:47.788Z",
		"size": 9758,
		"path": "../public/assets/createLucideIcon-B2hy5iH6.js"
	},
	"/assets/Fields-T44QgDTo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"852d-vmXAa4Kn65oyo+IPCvy8/DOaZiw\"",
		"mtime": "2026-09-03T07:05:47.715Z",
		"size": 34093,
		"path": "../public/assets/Fields-T44QgDTo.js"
	},
	"/assets/inbox-CLzUmmbx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11e-ZmtvMzcioPUj31a9FfIexqSX/+8\"",
		"mtime": "2026-09-03T07:05:47.788Z",
		"size": 286,
		"path": "../public/assets/inbox-CLzUmmbx.js"
	},
	"/assets/link-B7RPUtug.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53ce-e2s6xr6ZklfnBrx/I27lAx1I+XE\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 21454,
		"path": "../public/assets/link-B7RPUtug.js"
	},
	"/assets/index-CrRBd_DM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7e46d-gb8rfeby1zk6jsEspGmDP0GERug\"",
		"mtime": "2026-09-03T07:05:47.715Z",
		"size": 517229,
		"path": "../public/assets/index-CrRBd_DM.js"
	},
	"/assets/loader-circle-D6t1AH8o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-g+g2fIJBn76HlthyJjA9rL5KGo4\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 144,
		"path": "../public/assets/loader-circle-D6t1AH8o.js"
	},
	"/assets/Markdown-CXINS-rb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26735-xq2EwopiuObH6x2qfjiwBpCHJSc\"",
		"mtime": "2026-09-03T07:05:47.731Z",
		"size": 157493,
		"path": "../public/assets/Markdown-CXINS-rb.js"
	},
	"/assets/matchContext-DbhoL1ym.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7-E27EJGOdmoZ8OMqxucT7Bql1Wbc\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 167,
		"path": "../public/assets/matchContext-DbhoL1ym.js"
	},
	"/assets/not-found-i5RsCZif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-Trmr7GZIBZuvfg4uM18tBiRtOXg\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 118,
		"path": "../public/assets/not-found-i5RsCZif.js"
	},
	"/assets/our-work-BHCl5ZJR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5f5-jqzunAjQFv90roQD0oxjOsY4iR4\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 1525,
		"path": "../public/assets/our-work-BHCl5ZJR.js"
	},
	"/assets/plus-B1baU6kL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-wVzmBYrJK6qwlBir2L/wPv+UM/g\"",
		"mtime": "2026-09-03T07:05:47.797Z",
		"size": 153,
		"path": "../public/assets/plus-B1baU6kL.js"
	},
	"/assets/redirect-BWHIdfef.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a7-9vi0D0KznmmNmb85XtA7LDYYt7s\"",
		"mtime": "2026-09-03T07:05:48.040Z",
		"size": 423,
		"path": "../public/assets/redirect-BWHIdfef.js"
	},
	"/assets/routes-DVSDXKAH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"340e-0Jg3EpZ1XKg+YW9WJ2h7CDKjKf0\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 13326,
		"path": "../public/assets/routes-DVSDXKAH.js"
	},
	"/assets/services.index-DAAGMfZM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"78f-3okAWJq9fjT74ZTXfvJahfEwHYg\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 1935,
		"path": "../public/assets/services.index-DAAGMfZM.js"
	},
	"/assets/services._slug-BcUhEdoj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bcf-9n6dGHc44Q/WiEZTd2HbMMrc66A\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 3023,
		"path": "../public/assets/services._slug-BcUhEdoj.js"
	},
	"/assets/styles-DI54amHA.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"19d57-4sR6gpklcSLffe4P6xFnWDztUcM\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 105815,
		"path": "../public/assets/styles-DI54amHA.css"
	},
	"/assets/trash-2-_B23jU3t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-Z0RWTx0DrAIDH2x9y8v/XCAPmxA\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 328,
		"path": "../public/assets/trash-2-_B23jU3t.js"
	},
	"/assets/useAuth-Cvi_GpMs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ab-m6Isrj2hmDoPXpGjxZrBeZH1LaI\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 683,
		"path": "../public/assets/useAuth-Cvi_GpMs.js"
	},
	"/assets/useQuery-lWnFms1O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225f-MVnB57zMbgOzVZKskdf2SoQlIT8\"",
		"mtime": "2026-09-03T07:05:48.056Z",
		"size": 8799,
		"path": "../public/assets/useQuery-lWnFms1O.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_HuwHCb = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_HuwHCb
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
