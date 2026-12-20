import { r as e } from "./rolldown-runtime-DfEuXgQw.js";
import { ds as t, hn as n } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/useFormReset-CLd7i5GA.js
var r = /* @__PURE__ */ e(t(), 1);
function i(e, t, i) {
	let a = n((e) => {
		i && !e.defaultPrevented && i(t);
	});
	(0, r.useEffect)(() => {
		let t = e?.current?.form;
		return t?.addEventListener("reset", a), () => {
			t?.removeEventListener("reset", a);
		};
	}, [e]);
}
export { i as t };

//# sourceMappingURL=useFormReset-CLd7i5GA-CbLhk_25.js.map