import { Ba as e, Ca as t, Di as n, za as r } from "./index-DxNUz7Y8-B7kyrT14.js";
import { t as i } from "./styled-components-dmsk7jA2-BSPptw6Y.js";
// ../react/build/InputInstructions-iaNkcQ44.js
var a = e`
  50% {
    color: rgba(0, 0, 0, 0);
  }
`, o = /* @__PURE__ */ n("span", { target: "edlqvik0" })(({ includeDot: e, shouldBlink: t, theme: n }) => ({
	...e ? { "&::before": {
		opacity: 1,
		content: "\"•\"",
		animation: "none",
		color: n.colors.grayTextColor,
		margin: `0 ${n.spacing.twoXS}`
	} } : {},
	...t ? {
		color: n.colors.redTextColor,
		animationName: `${a}`,
		animationDuration: "0.5s",
		animationIterationCount: 5
	} : {}
}), ""), s = ({ dirty: e, value: n, inForm: a, maxLength: s, className: c, type: l = "single", allowEnterToSubmit: u = !0 }) => {
	let d = [], f = (e, t = !1) => {
		d.push(/* @__PURE__ */ r.jsx(o, {
			includeDot: d.length > 0,
			shouldBlink: t,
			children: e
		}, d.length));
	};
	if (u) {
		let e = a ? "submit form" : "apply";
		l === "multiline" ? f(`Press ${t() ? "⌘" : "Ctrl"}+Enter to ${e}`) : l === "single" && f(`Press Enter to ${e}`);
	}
	return s && (l !== "chat" || e) && f(`${n.length}/${s}`, e && n.length >= s), /* @__PURE__ */ r.jsx(i, {
		"data-testid": "InputInstructions",
		className: c,
		children: d
	});
};
export { s as t };

//# sourceMappingURL=InputInstructions-iaNkcQ44-B34AH7mX.js.map