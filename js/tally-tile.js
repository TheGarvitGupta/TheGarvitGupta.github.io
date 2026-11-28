/* The Tally tile: the scene from Tally's own sign-in page, playing in the card. A message to Claude types into a composer and is
   sent, Claude logs it, and its words fly into measured food rows while the calories ring fills; then a weigh-in lands on the
   weight card, beside this week's lifts and runs. The next round goes to ChatGPT with its own meal and weigh-in.
   It is a port of Fitness: public/fitness/js/signin.js, with its styles in css/tally-tile.css. The scene is laid out at a fixed
   size and scaled to the tile. The food drawings are Tally's own, copied into images/work/tally.
   It runs only while it is on screen; with reduced motion it is the first round finished, standing still.
   It was first drawn in demo/tally-tile.html, which still shows the card by itself. */
(function () {
	"use strict";
	var tile = document.getElementById("tally-tile");
	if (!tile) return;
	var script = document.currentScript;
	var ART = script ? new URL("../images/work/tally/", script.src).href : "images/work/tally/";

	var CHECK = '<svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.6-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var SEND = '<svg viewBox="0 0 16 16"><path d="M8 12.5v-9M4 7.2 8 3.2l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var TICK = '<svg viewBox="0 0 16 16"><path d="M3.5 8.4 6.6 11.3 12.5 4.9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var AI = {
		claude: { name: "Claude", svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>' },
		chatgpt: { name: "ChatGPT", svg: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>' }
	};

	// This week, Monday to Sunday, as an example plan: lifts and runs done before today, still planned after.
	var PLAN = ["lift", "run", "lift", null, "run", "lift", null];
	function week() {
		var now = new Date(), today = (now.getDay() + 6) % 7;
		var mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - today);
		var sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
		function md(d, o) { return d.toLocaleDateString(undefined, o); }
		var range = mon.getMonth() === sun.getMonth() ? md(mon, { month: "short", day: "numeric" }) + " – " + sun.getDate() : md(mon, { month: "short", day: "numeric" }) + " – " + md(sun, { month: "short", day: "numeric" });
		var done = { lift: 0, run: 0 };
		var days = PLAN.map(function (kind, i) {
			var d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i), letter = md(d, { weekday: "narrow" });
			var did = kind && i <= today;
			if (did) done[kind]++;
			var slot = !kind ? '<span class="si-slot"></span>' : did ? '<span class="si-slot si-' + kind + '"><i>' + TICK + "</i></span>" : '<span class="si-slot si-' + kind + ' si-plan"></span>';
			return '<div class="si-wd' + (i === today ? " si-today" : "") + '">' + slot + letter + "</div>";
		}).join("");
		return '<div class="si-card si-week">' +
			'<div class="si-eyebrow"><span class="si-pip" style="--k:var(--lift)"></span>This week<span class="si-range">' + range + "</span></div>" +
			'<div class="si-days">' + days + "</div>" +
			'<div class="si-tally"><span class="si-lift">Lifts <b>' + done.lift + '</b> of 3</span><span class="si-run">Runs <b>' + done.run + "</b> of 2</span></div>" +
			"</div>";
	}

	function row(k, f) {
		return '<div class="si-row" data-k="r' + k + '"><img src="' + ART + f.img + '.svg" alt="">' +
			'<div class="si-t"><div class="si-title" data-k="t' + k + '">' + f.title + '</div><div class="si-sub">' + f.sub + "</div></div>" +
			'<div class="si-n">' + f.kcal + "<small>kcal</small></div>" +
			'<div class="si-n si-p">' + f.prot + " g<small>protein</small></div></div>";
	}

	// Each round goes to the next assistant with its own meal and weigh-in. The first is what the still scene shows, finished.
	var ROUNDS = [
		{ ai: "claude", say: ["Blueberry oatmeal", " and a ", "latte"],
			foods: [{ img: "oatmeal-berries", title: "Blueberry oatmeal", sub: "Homemade · 8:10", kcal: 320, prot: 11 },
				{ img: "latte", title: "Latte", sub: "Takeout · 8:15 · $5.40", kcal: 190, prot: 10 }],
			from: ["172.8", "1.8"], to: ["172.4", "2.2"] },
		{ ai: "chatgpt", say: ["Burrito bowl", " and a ", "matcha"],
			foods: [{ img: "burrito-bowl", title: "Burrito bowl", sub: "Takeout · 12:40 · $13.50", kcal: 640, prot: 38 },
				{ img: "matcha", title: "Matcha", sub: "Dine-in · 12:55 · $6", kcal: 120, prot: 4 }],
			from: ["172.4", "2.2"], to: ["171.9", "2.7"] }
	];
	ROUNDS.forEach(function (R) { R.foods.forEach(function (f) { new Image().src = ART + f.img + ".svg"; }); });
	var R0 = ROUNDS[0];

	tile.innerHTML = '<div class="tt" aria-hidden="true">' +
		'<div class="tt-light"><i class="si-glow si-g-lift"></i><i class="si-glow si-g-run"></i><i class="si-glow si-g-food"></i><i class="si-glow si-g-weight"></i></div>' +
		'<div class="tt-stage"><div class="si-glass">' +
		'<div class="tt-l">' +
		'<div class="si-chat">' +
		'<div class="si-ais"><span class="si-ai si-claude on" data-ai="claude">' + AI.claude.svg + '</span><span class="si-ai si-chatgpt" data-ai="chatgpt">' + AI.chatgpt.svg + "</span></div>" +
		'<div class="si-box"><div class="si-msg"><span class="si-ph">Message <span class="si-ph-n">Claude</span></span><span class="si-text"><span class="si-w">Blueberry oatmeal</span><span class="si-w"> and a </span><span class="si-w">latte</span></span><span class="si-caret" hidden></span><span class="si-send">' + SEND + "</span></div></div>" +
		'<div class="si-reply"><span class="si-who"><span class="si-av si-claude">' + AI.claude.svg + '</span><b>Claude</b></span><span class="si-dots" hidden><i></i><i></i><i></i></span><span class="si-done"><span class="si-check">' + CHECK + '</span><span class="si-rtext">Logged 2 foods</span></span></div>' +
		"</div>" +
		'<div class="si-card si-day"><div class="si-head"><div>' +
		'<div class="si-eyebrow">Today</div>' +
		'<div class="si-kcal"><span data-k="kcal">510</span><small>kcal</small></div>' +
		'<div class="si-macros"><b data-k="prot">21</b> g protein · <span data-k="count">2 foods</span></div></div>' +
		'<div class="si-ring"><svg viewBox="0 0 64 64"><circle class="si-track" cx="32" cy="32" r="27" fill="none" stroke-width="7"/><circle class="si-fill" cx="32" cy="32" r="27" fill="none" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="76"/></svg>' +
		'<div class="si-ring-l"><span><span data-k="pct">24</span>%<small>of 2,100</small></span></div></div></div>' +
		'<div class="si-rows">' + row(1, R0.foods[0]) + row(2, R0.foods[1]) + '<div class="si-empty">Nothing logged yet today</div></div></div>' +
		"</div>" +
		'<div class="si-pair">' + week() +
		'<div class="si-card si-wt"><div class="si-eyebrow"><span class="si-pip" style="--k:var(--weight)"></span>Weight</div>' +
		'<div class="si-wt-n" data-k="wtn">172.4<small>lb</small></div><div class="si-wt-sub">−2.2 lb</div>' +
		'<div class="si-spark"><svg viewBox="0 0 200 48" preserveAspectRatio="none">' +
		'<path class="si-area" d="M4 10 L32 17 L60 14 L88 24 L116 30 L144 34 L172 37 L172 48 L4 48 Z"/><path class="si-area si-seg-area" d="M172 37 L196 42 L196 48 L172 48 Z"/>' +
		'<path class="si-ln" d="M4 10 L32 17 L60 14 L88 24 L116 30 L144 34 L172 37"/><path class="si-ln si-seg" d="M172 37 L196 42" pathLength="1"/>' +
		'</svg><i class="si-halo"></i><i class="si-dot"></i></div></div>' +
		"</div>" +
		"</div></div></div>";

	var root = tile.querySelector(".tt"), stage = root.querySelector(".tt-stage");
	function $(s) { return root.querySelector(s); }
	function k(n) { return root.querySelector('[data-k="' + n + '"]'); }

	// The scene is laid out at a fixed width, and as tall as the tile is for that width: wide, it has the week and weight beside
	// today; narrow (a phone), today alone, so its words stay big enough to read.
	var S = 1;
	function size() {
		var w = tile.clientWidth, h = tile.clientHeight;
		if (!w || !h) return;
		var narrow = w < 560, W = narrow ? 540 : 696;
		S = w / W;
		root.classList.toggle("tt-narrow", narrow);
		stage.style.width = W + "px";
		stage.style.height = h / S + "px";
		stage.style.padding = narrow ? "12px" : "";
		stage.style.transform = "scale(" + S + ")";
	}
	size();
	window.addEventListener("resize", size);

	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;   // the markup is round one, finished

	var glass = $(".si-glass"), box = $(".si-box"), ais = $(".si-ais"), phName = $(".si-ph-n"), who = $(".si-who");
	var msg = $(".si-msg"), msgText = $(".si-text"), caret = $(".si-caret");
	var reply = $(".si-reply"), dots = $(".si-dots"), done = $(".si-done"), rtext = $(".si-rtext");
	var r1 = k("r1"), r2 = k("r2"), t1 = k("t1"), t2 = k("t2"), empty = $(".si-empty");
	var kcal = k("kcal"), prot = k("prot"), count = k("count"), pct = k("pct"), ring = $(".si-fill");
	var wt = $(".si-wt"), wtn = k("wtn"), wtSub = $(".si-wt-sub");
	function weigh(n, d) { wtn.innerHTML = n + "<small>lb</small>"; wtSub.textContent = "−" + d + " lb"; }
	var GOAL = 2100;

	// A clock that only runs while the tile is on screen and the tab is visible.
	var clock = 0, last = 0, raf = 0, seen = true, jobs = [], flights = [];
	function running() { return seen && !document.hidden; }
	function frame(t) {
		raf = 0;
		var dt = last ? Math.min(t - last, 50) : 16;
		last = t;
		clock += dt;
		jobs.slice().forEach(function (j) { j(clock); });
		go();
	}
	function go() {
		var on = running();
		root.classList.toggle("tt-paused", !on);
		flights.forEach(function (a) { if (on) a.play(); else a.pause(); });
		if (on && !raf) raf = requestAnimationFrame(frame);
		if (!on) { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; }
	}
	function drop(arr, x) { var i = arr.indexOf(x); if (i >= 0) arr.splice(i, 1); }
	document.addEventListener("visibilitychange", go);
	if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; go(); }).observe(tile);

	function sleep(ms) {
		return new Promise(function (res) {
			var end = clock + ms;
			function j(c) { if (c >= end) { drop(jobs, j); res(); } }
			jobs.push(j);
		});
	}
	function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
	function tween(ms, fn) {
		return new Promise(function (res) {
			var start = clock;
			function j(c) { var x = Math.min((c - start) / ms, 1); fn(easeOut(x)); if (x >= 1) { drop(jobs, j); res(); } }
			jobs.push(j);
		});
	}
	function later(ms, fn) { sleep(ms).then(fn); }

	var totals = { kcal: 0, prot: 0 };
	function setTotals(kc, p) {
		totals = { kcal: kc, prot: p };
		kcal.textContent = Math.round(kc).toLocaleString();
		prot.textContent = Math.round(p);
		pct.textContent = Math.round(Math.min(kc / GOAL, 1) * 100);
		ring.style.opacity = kc >= 1 ? "1" : "0";   // a round cap at zero would leave a dot
	}
	function tallyTo(kc, p, ms) {
		var k0 = totals.kcal, p0 = totals.prot;
		ring.style.strokeDashoffset = String(100 - Math.min(kc / GOAL, 1) * 100);
		return tween(ms, function (x) { setTotals(k0 + (kc - k0) * x, p0 + (p - p0) * x); });
	}

	// The composer: full width, "Message Claude" until text arrives, a send button on the right.
	function compose() {
		var was = msg.style.transition;
		msg.style.transition = "none";
		msg.classList.add("compose", "empty");
		msg.classList.remove("sent");
		msg.style.width = box.clientWidth + "px";
		msgText.textContent = "";
		void msg.offsetWidth;
		msg.style.transition = was;
	}
	function setMessage(parts) {
		return parts.map(function (text) {
			var w = document.createElement("span");
			w.className = "si-w";
			w.dataset.full = text;
			msgText.appendChild(w);
			return w;
		});
	}
	function type(spans) {
		msg.classList.remove("empty");
		caret.hidden = false;
		var p = Promise.resolve();
		spans.forEach(function (w) {
			var full = w.dataset.full;
			for (var i = 1; i <= full.length; i++) (function (i) {
				p = p.then(function () { w.textContent = full.slice(0, i); return sleep(full[i - 1] === " " ? 70 : 34 + Math.random() * 38); });
			})(i);
		});
		return p.then(function () { return sleep(380); }).then(function () { caret.hidden = true; });
	}
	// Send: the button taps, and the composer shrinks into a sent bubble on the right.
	function send() {
		msg.classList.add("tap");
		return sleep(160).then(function () {
			msg.classList.remove("tap");
			msg.style.width = Math.ceil(msgText.getBoundingClientRect().width / S) + 32 + "px";
			msg.classList.remove("compose");
			msg.classList.add("sent");
			return sleep(560);
		});
	}

	// Moves a word from the message to where it lives in the card, then hands over to the real text. Positions on screen are
	// divided by the tile's scale, since the word moves inside the scaled glass.
	function fly(src, target, delay) {
		var g = glass.getBoundingClientRect();
		var ox = g.left + glass.clientLeft * S, oy = g.top + glass.clientTop * S;
		var a = src.getBoundingClientRect(), b = target.getBoundingClientRect();
		var cs = getComputedStyle(src), ct = getComputedStyle(target);
		var scale = parseFloat(ct.fontSize) / parseFloat(cs.fontSize);
		var el = document.createElement("div");
		el.className = "si-fly";
		el.textContent = src.textContent.trim();
		el.style.font = cs.font; el.style.letterSpacing = cs.letterSpacing; el.style.color = cs.color;
		glass.appendChild(el);
		var lead = src.textContent.length - src.textContent.replace(/^\s+/, "").length;
		var ax = (a.left - ox) / S + (lead ? (a.width - el.getBoundingClientRect().width) / S : 0);
		var ay = (a.top - oy) / S, bx = (b.left - ox) / S, by = (b.top - oy) / S + (b.height / S - (a.height / S) * scale) / 2;
		var mx = ax + (bx - ax) * 0.5, my = Math.min(ay, by) + (by - ay) * 0.5 - 18;
		target.style.transition = "none";
		target.style.opacity = "0";
		var anim = el.animate([
			{ transform: "translate(" + ax + "px, " + ay + "px) scale(1)", color: cs.color },
			{ transform: "translate(" + mx + "px, " + my + "px) scale(" + (1 + scale) / 2 + ")", offset: 0.5 },
			{ transform: "translate(" + bx + "px, " + by + "px) scale(" + scale + ")", color: ct.color }
		], { duration: 950, delay: delay || 0, easing: "cubic-bezier(0.5, 0, 0.2, 1)", fill: "both" });
		flights.push(anim);
		if (!running()) anim.pause();
		anim.ready.then(function () { src.style.opacity = "0"; });
		return anim.finished.then(function () {
			drop(flights, anim);
			target.style.transition = "opacity 0.3s";
			target.style.opacity = "";
			el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(function () { el.remove(); });
		});
	}
	function evaporate(spans) {
		spans.forEach(function (w, i) { w.style.transitionDelay = i * 40 + "ms"; w.classList.add("si-evap"); });
	}
	function showReply(state, text) {
		reply.classList.remove("pre", "gone");
		dots.hidden = state !== "thinking";
		done.hidden = state !== "done";
		if (text) rtext.textContent = text;
	}
	// Once its words have left, the sent bubble lifts away; later the empty composer fades back in.
	function liftMessage() { return sleep(140).then(function () { msg.classList.add("gone"); }); }
	function clearMessage() {
		compose();
		msg.classList.add("pre");
		void msg.offsetWidth;
		msg.classList.remove("gone", "pre");
	}

	// Switches who the message goes to: the pill slides to its logo, and the composer and reply follow.
	var turn = 0;
	function useAI(key) {
		ais.style.setProperty("--i", Object.keys(AI).indexOf(key));
		Array.prototype.forEach.call(ais.querySelectorAll("[data-ai]"), function (el) { el.classList.toggle("on", el.dataset.ai === key); });
		phName.textContent = AI[key].name;
		who.innerHTML = '<span class="si-av si-' + key + '">' + AI[key].svg + "</span><b>" + AI[key].name + "</b>";
	}
	// Rows are filled while hidden, just before their words arrive.
	function fill(r, f) {
		r.querySelector("img").src = ART + f.img + ".svg";
		r.querySelector(".si-title").textContent = f.title;
		r.querySelector(".si-sub").textContent = f.sub;
		var n = r.querySelectorAll(".si-n");
		n[0].innerHTML = f.kcal + "<small>kcal</small>";
		n[1].innerHTML = f.prot + " g<small>protein</small>";
	}
	function blank() {
		compose();
		reply.classList.add("pre");
		r1.classList.add("pre"); r2.classList.add("pre");
		wt.classList.add("pre");
		wt.classList.remove("land");
		weigh.apply(null, R0.from);
		empty.classList.add("on");
		count.textContent = "0 foods";
		ring.style.strokeDashoffset = "100";
		setTotals(0, 0);
	}

	function cycle() {
		var R = ROUNDS[turn++ % ROUNDS.length], next = ROUNDS[turn % ROUNDS.length], words, w2, lb;
		function sum(key) { return R.foods.reduce(function (a, f) { return a + f[key]; }, 0); }
		useAI(R.ai);
		fill(r1, R.foods[0]);
		fill(r2, R.foods[1]);
		// 1. The meal.
		return sleep(900)
			.then(function () { words = setMessage(R.say); return type(words); })
			.then(send)
			.then(function () { showReply("thinking"); return sleep(1150); })
			.then(function () { showReply("done", "Logged 2 foods"); return sleep(600); })
			// 2. The words become rows.
			.then(function () {
				empty.classList.remove("on");
				evaporate([words[1]]);
				r1.classList.remove("pre");
				var f1 = fly(words[0], t1);
				later(180, function () { r2.classList.remove("pre"); });
				var f2 = fly(words[2], t2, 180);
				liftMessage();
				count.textContent = "1 food";
				later(180, function () { count.textContent = "2 foods"; });
				return sleep(420).then(function () { return Promise.all([f1, f2, tallyTo(sum("kcal"), sum("prot"), 1500)]); });
			})
			.then(function () { return sleep(700); })
			.then(function () { reply.classList.add("gone"); clearMessage(); return sleep(1100); })
			// 3. The weigh-in.
			.then(function () { lb = R.to[0] + " lb"; w2 = setMessage(["Weighed ", lb]); return type(w2); })
			.then(send)
			.then(function () { showReply("thinking"); return sleep(950); })
			.then(function () { showReply("done", "Logged " + lb); return sleep(560); })
			.then(function () {
				evaporate([w2[0]]);
				wt.classList.remove("pre");
				weigh.apply(null, R.to);
				var f3 = fly(w2[1], wtn);
				liftMessage();
				return sleep(820).then(function () { wt.classList.add("land"); return f3; });
			})
			.then(function () { return sleep(800); })
			.then(function () { reply.classList.add("gone"); clearMessage(); return sleep(5200); })
			// 4. Rest on the finished day, then let it go.
			.then(function () {
				r1.classList.add("out"); r2.classList.add("out");
				wt.classList.add("pre");
				wt.classList.remove("land");
				later(400, function () { weigh.apply(null, next.from); });
				return tallyTo(0, 0, 1100);
			})
			.then(function () {
				count.textContent = "0 foods";
				empty.classList.add("on");
				r1.classList.add("pre"); r2.classList.add("pre");
				return sleep(700);
			})
			.then(function () { r1.classList.remove("out"); r2.classList.remove("out"); return sleep(600); });
	}

	root.classList.add("instant");
	blank();
	void root.offsetWidth;
	root.classList.remove("instant");
	go();
	(function loop() { cycle().then(loop); })();
})();
