import { D as e } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/useCollator-DZERuhbD.js
var t = /* @__PURE__ */ new Map();
function n(n) {
	let { locale: r } = e(), i = r + (n ? Object.entries(n).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (t.has(i)) return t.get(i);
	let a = new Intl.Collator(r, n);
	return t.set(i, a), a;
}
export { n as t };

//# sourceMappingURL=useCollator-DZERuhbD-BD_1dT7K.js.map