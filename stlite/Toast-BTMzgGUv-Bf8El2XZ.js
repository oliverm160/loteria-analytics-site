import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { $a as t, Lo as n, Wo as r, _n as i, ds as a, tr as o, za as s } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/Toast-BTMzgGUv.js
var c = /* @__PURE__ */ e(a(), 1);
function l({ element: e, toastId: a }) {
	let { body: l, icon: u, duration: d } = e, f = r();
	(0, c.useEffect)(() => {
		if (f.inSidebar || n.visibleToasts.some((e) => e.content.toastId === a)) return;
		let e = t(d) ? d === 0 ? void 0 : d * 1e3 : 4e3;
		n.add({
			body: l,
			icon: u || void 0,
			toastId: a
		}, { timeout: e });
	}, []);
	let p = /* @__PURE__ */ s.jsx(i, {
		kind: o.ERROR,
		body: "Streamlit API Error: `st.toast` cannot be called directly on the sidebar with `st.sidebar.toast`.\n        See our `st.toast` API [docs](https://docs.streamlit.io/develop/api-reference/status/st.toast) for more information."
	});
	return f.inSidebar ? p : null;
}
var u = (0, c.memo)(l);
export { u as default };

//# sourceMappingURL=Toast-BTMzgGUv-Bf8El2XZ.js.map