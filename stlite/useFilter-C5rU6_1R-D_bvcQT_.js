import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { t } from "./useCollator-DZERuhbD-BD_1dT7K.js";
import { ds as n } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/useFilter-C5rU6_1R.js
var r = /* @__PURE__ */ e(n(), 1);
function i(e) {
	let n = t({
		usage: "search",
		...e
	}), i = (0, r.useCallback)((e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.compare(e.slice(0, t.length), t) === 0), [n]), a = (0, r.useCallback)((e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.compare(e.slice(-t.length), t) === 0), [n]), o = (0, r.useCallback)((e, t) => {
		if (t.length === 0) return !0;
		e = e.normalize("NFC"), t = t.normalize("NFC");
		let r = 0, i = t.length;
		for (; r + i <= e.length; r++) {
			let a = e.slice(r, r + i);
			if (n.compare(t, a) === 0) return !0;
		}
		return !1;
	}, [n]);
	return (0, r.useMemo)(() => ({
		startsWith: i,
		endsWith: a,
		contains: o
	}), [
		i,
		a,
		o
	]);
}
export { i as t };

//# sourceMappingURL=useFilter-C5rU6_1R-D_bvcQT_.js.map