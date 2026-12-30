import { readRamp, smellGrain, whileVisible } from "./smellGrain";

const RAMPS: Record<string, string> = {
	huevo: "#F1EFE2,#E9DE7A,#B9B83A,#4C571B",
	cloaca: "#ECEAE1,#B9B58A,#7C7A45,#33321D",
	carne: "#F5E9E6,#EBA79B,#B94A55,#551B2C",
	grasa: "#F3EEE0,#E8C978,#B98A3C,#4A3214",
	verdura: "#EDF1E6,#B7CF86,#6F8F45,#26391D",
	cuero: "#F1EAE3,#D9B08C,#9A6440,#3A2118",
	amoniaco: "#EEF2E6,#D5E86B,#7DBD9A,#174A46",
	nafta: "#E8EEF0,#7FC4C9,#E79A5B,#1F4A5C",
	remedio: "#EEF0F4,#B9CBE8,#6F8FC0,#1D2F52",
	fosforo: "#F3ECE8,#F0A08A,#C9503A,#4A1A16",
	humo: "#F0ECE7,#E6A878,#8E807B,#2F2C30",
	nose: "#EEF1F0,#CBD0CB,#8F9791,#2C3230",
};
const LEVELS = [0.02, 0.36, 0.68, 0.97];
const WORDS = [
	["Sin olor", "No siento nada raro"],
	["Tenue", "Se siente si presto atención"],
	["Fuerte", "Se siente enseguida"],
	["Muy fuerte", "No se aguanta"],
];

/**
 * Fills every <canvas data-g="smell" data-n="level"> inside root with grain.
 * data-vivo keeps moving; data-sube climbs from "Sin olor" to "Muy fuerte" and changes the words of its screen.
 * Returns rest(ms), to leave the grain still while something else moves.
 */
export function smellPieces(root: HTMLElement) {
	const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const paint = smellGrain();
	const pieces = [...root.querySelectorAll<HTMLCanvasElement>("canvas[data-g]")].map((canvas, i) => ({
		canvas,
		context: canvas.getContext("2d")!,
		ramp: readRamp(RAMPS[canvas.dataset.g!]),
		step: Number(canvas.dataset.n),
		moves: "vivo" in canvas.dataset,
		climbs: "sube" in canvas.dataset,
		background: !!canvas.closest(".fo"),
		seed: 1 + (i % 11) * 1.7,
		seen: false,
		level: 0,
		word: -1,
	}));
	type Piece = (typeof pieces)[number];
	const density = () => Math.min(2, window.devicePixelRatio || 1);
	let now = 0;
	let quietUntil = 0;

	const climb = (p: Piece, dt: number) => {
		const step = calm ? 2 : [0, 1, 2, 3, 3][Math.floor(now / 2.2) % 5];
		const screen = p.canvas.closest<HTMLElement>(".pan")!;
		if (step !== p.word) {
			p.word = step;
			screen.querySelector("strong")!.textContent = WORDS[step][0];
			screen.querySelector(":scope > em")!.textContent = WORDS[step][1];
			screen.querySelectorAll(".guia i").forEach((mark, i) => mark.classList.toggle("on", i === step));
		}
		const goal = step ? LEVELS[step] : 0;
		p.level += (goal - p.level) * (calm ? 1 : 1 - Math.exp(-dt * (goal > p.level ? 1.7 : 5)));
		screen.classList.toggle("os", p.level > 0.82);
		paint?.(p.context, p.ramp, p.level, 6 + now * 1.3, 3.7, Math.max(1, (p.canvas.width / 390) * 1.15));
	};
	const draw = (p: Piece, dt = 0) => {
		if (!p.canvas.width) return;
		if (p.climbs) return climb(p, dt);
		const breath = p.moves && p.step && p.step < 3 ? Math.sin(now * 0.8 + p.seed) * 0.05 : 0;
		paint?.(p.context, p.ramp, LEVELS[p.step] + breath, 4 + now * 1.4, p.seed, p.background ? density() : undefined);
	};

	const sizes = new ResizeObserver((entries) =>
		entries.forEach(({ target }) => {
			const p = pieces.find(({ canvas }) => canvas === target)!;
			p.canvas.width = Math.max(8, Math.round(p.canvas.offsetWidth * density()));
			p.canvas.height = Math.max(8, Math.round(p.canvas.offsetHeight * density()));
			draw(p);
		}),
	);
	const sight = new IntersectionObserver((entries) =>
		entries.forEach(({ target, isIntersecting }) => (pieces.find(({ canvas }) => canvas === target)!.seen = isIntersecting)),
	);
	pieces.forEach((p) => {
		sizes.observe(p.canvas);
		if (p.moves || p.climbs) sight.observe(p.canvas);
	});
	if (!calm)
		whileVisible(root, (t) => {
			const dt = Math.min(0.1, Math.max(0, t - now));
			now = t;
			if (performance.now() < quietUntil) return;
			pieces.forEach((p) => p.seen && draw(p, dt));
		});

	return { rest: (ms: number) => (quietUntil = performance.now() + ms) };
}
