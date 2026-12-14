// Mock-DOM test harness for index.html — run: node test.js
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const htmlDefaults = {};
for (const mm of html.matchAll(/<input[^>]*?id="([^"]+)"[^>]*?value="([^"]*)"/g)) htmlDefaults[mm[1]] = mm[2];

class El {
	constructor(tag) {
		this.tag = tag; this.value = ""; this.innerHTML = ""; this.textContent = "";
		this.hidden = false; this.dataset = {}; this.style = {}; this.attrs = {};
		this.listeners = {}; this.children = []; this._q = {};
		this.classList = {
			_s: new Set(),
			toggle(c, f) { f ? this._s.add(c) : this._s.delete(c); },
			add(c) { this._s.add(c); },
			contains(c) { return this._s.has(c); }
		};
	}
	addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
	click() { (this.listeners.click || []).forEach(f => f()); }
	setAttribute(k, v) { this.attrs[k] = v; }
	appendChild(c) { this.children.push(c); return c; }
	querySelector(sel) { return this._q[sel] || (this._q[sel] = new El("span")); }
	remove() {}
	select() {}
}

const byId = {};
const devButtons = ["phone", "tablet", "monitor", "tv"].map(d => {
	const e = new El("button"); e.dataset.dev = d; return e;
});
global.document = {
	documentElement: new El("html"),
	getElementById(id) { if (!byId[id]) { const e = new El("input"); e.value = htmlDefaults[id] || ""; byId[id] = e; } return byId[id]; },
	createElement(tag) { return new El(tag); },
	querySelectorAll(sel) {
		if (sel === ".chip") return byId.chips.children;
		if (sel === "#devSeg button") return devButtons;
		return [];
	}
};
global.window = { devicePixelRatio: 1 };
global.screen = { width: 1920, height: 1080 };
global.location = { hash: "", href: "https://allanhal.github.io/dpi-ppi-calculator/" };
global.history = { calls: [], replaceState(a, b, url) { this.calls.push(url); } };
global.matchMedia = () => ({ matches: false });
global.localStorage = { getItem: () => null, setItem: () => {} };
global.navigator = {};

const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.error("FAIL: no inline <script> found"); process.exit(1); }
eval(m[1]);

let failed = 0;
function check(name, cond, extra) {
	if (cond) console.log("PASS  " + name);
	else { failed++; console.log("FAIL  " + name + (extra ? "  → " + extra : "")); }
}

// init: screen fallback prefill (1920x1080) + 24" default diagonal
check("prefill width 1920", byId.hor.value == 1920, String(byId.hor.value));
check("prefill height 1080", byId.vert.value == 1080, String(byId.vert.value));
// 1920x1080 @ 24" -> ~91.8 PPI
check("big PPI 91.8", byId.bigPpi.innerHTML.includes("91.8"), byId.bigPpi.innerHTML);
check("hash synced", history.calls.some(u => u === "#1920,1080,24"), JSON.stringify(history.calls));
// monitor thresholds [100,150,300]: 91.8 -> Coarse
check("verdict Coarse (monitor)", byId.verdict.innerHTML.includes("Coarse"), byId.verdict.innerHTML);
check("verdict mentions monitor", byId.verdict.innerHTML.includes("monitor"), byId.verdict.innerHTML);
// 10 preset chips built
check("10 chips built", byId.chips.children.length === 10, String(byId.chips.children.length));

// device switch -> phone: thresholds [150,300,450], still Coarse but text says phone
devButtons[0].click();
check("device=phone aria-pressed", devButtons[0].attrs["aria-pressed"] === "true");
check("verdict says phone", byId.verdict.innerHTML.includes("phone"), byId.verdict.innerHTML);

// print A: 6x4 in @ 300 dpi -> 1800 x 1200 px, 2.2 MP
check("print A pixels", byId.printOutA.innerHTML.includes("1,800") && byId.printOutA.innerHTML.includes("1,200"), byId.printOutA.innerHTML);
check("print A MP", byId.printOutA.innerHTML.includes("2.2 MP"), byId.printOutA.innerHTML);
check("print A quality", byId.printOutA.innerHTML.includes("photo quality"), byId.printOutA.innerHTML);

// print B: 1800x1200 px @ 300 dpi -> 6.00" x 4.00"
check("print B size", byId.printOutB.innerHTML.includes("6.00&quot;") && byId.printOutB.innerHTML.includes("4.00&quot;"), byId.printOutB.innerHTML);

// print mode toggle
byId.printModeB.click();
check("print mode B shown", byId.printB.hidden === false && byId.printA.hidden === true);

// compare defaults: A=91.8, B=108.8, C=137.7 -> C wins
check("compare A PPI", byId.aP.innerHTML.includes("91.8"), byId.aP.innerHTML);
check("compare B PPI", byId.bP.innerHTML.includes("108.8"), byId.bP.innerHTML);
check("compare C PPI", byId.cP.innerHTML.includes("137.7"), byId.cP.innerHTML);
check("compare C wins", byId.sideC.classList.contains("win") && !byId.sideA.classList.contains("win") && !byId.sideB.classList.contains("win"));

// drop C -> B is sole max -> B wins
byId.c3D.value = "";
byId.c3D.listeners.input.forEach(f => f());
check("compare B wins", byId.sideB.classList.contains("win") && !byId.sideA.classList.contains("win") && !byId.sideC.classList.contains("win"));

// fillA copies current calculator values into A
byId.fillA.click();
check("fillA copies", byId.aW.value == 1920 && byId.aH.value == 1080, byId.aW.value + "x" + byId.aH.value);

// re-enter C: C wins again
byId.c3W.value = "3840"; byId.c3H.value = "2160"; byId.c3D.value = "32";
byId.c3D.listeners.input.forEach(f => f());
check("compare C re-enter PPI", byId.cP.innerHTML.includes("137.7"), byId.cP.innerHTML);
check("compare C re-enter wins", byId.sideC.classList.contains("win") && !byId.sideA.classList.contains("win") && !byId.sideB.classList.contains("win"));

// compare tie: C matches B (2560x1440@27) -> no winner highlighted
byId.c3W.value = "2560"; byId.c3H.value = "1440"; byId.c3D.value = "27";
byId.c3D.listeners.input.forEach(f => f());
check("compare tie -> none win", !byId.sideA.classList.contains("win") && !byId.sideB.classList.contains("win") && !byId.sideC.classList.contains("win"));

console.log(failed === 0 ? "\nALL TESTS PASSED" : "\n" + failed + " TEST(S) FAILED");
process.exit(failed === 0 ? 0 : 1);