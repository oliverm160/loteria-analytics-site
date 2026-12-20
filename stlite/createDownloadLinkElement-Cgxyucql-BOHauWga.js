import { Cr as e } from "./index-DxNUz7Y8-B7kyrT14.js";
// ../react/build/createDownloadLinkElement-Cgxyucql.js
var t = ({ enforceDownloadInNewTab: t, url: n, filename: r }) => {
	let i = document.createElement("a");
	i.setAttribute("href", n), t ? i.setAttribute("target", "_blank") : i.setAttribute("target", "_self");
	let a = e.DOWNLOAD_ASSETS_BASE_URL;
	return a && n.startsWith(a) && !window.navigator.userAgent.includes("Firefox") || i.setAttribute("download", r), i;
};
export { t };

//# sourceMappingURL=createDownloadLinkElement-Cgxyucql-BOHauWga.js.map