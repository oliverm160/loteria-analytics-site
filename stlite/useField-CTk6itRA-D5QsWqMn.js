import { M as e, Nt as t, i as n } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/useField-CTk6itRA.js
function r(r) {
	let { description: i, errorMessage: a, isInvalid: o, validationState: s } = r, { labelProps: c, fieldProps: l } = n(r), u = e([
		!!i,
		!!a,
		o,
		s
	]), d = e([
		!!i,
		!!a,
		o,
		s
	]);
	return l = t(l, { "aria-describedby": [
		u,
		d,
		r["aria-describedby"]
	].filter(Boolean).join(" ") || void 0 }), {
		labelProps: c,
		fieldProps: l,
		descriptionProps: { id: u },
		errorMessageProps: { id: d }
	};
}
export { r as t };

//# sourceMappingURL=useField-CTk6itRA-D5QsWqMn.js.map