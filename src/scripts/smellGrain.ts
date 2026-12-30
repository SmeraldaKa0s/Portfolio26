// The grain of the Narices app: a smell is a ramp of four colours that fills a box from below, up to a level (0 to 1).
// One WebGL canvas, shared by every piece on the page, paints each box and is copied into its own 2D canvas.
const FRAGMENT = `precision highp float;uniform vec2 R;uniform float T,L,S,K;uniform vec3 A,B,C,D;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.6+n(p*2.03+7.)*.28+n(p*4.1+3.)*.12;}
vec3 ramp(float d){d=clamp(d,0.,1.);return d<.36?mix(A,B,smoothstep(0.,.36,d)):d<.7?mix(B,C,smoothstep(.36,.7,d)):mix(C,D,smoothstep(.7,1.,d));}
void main(){vec2 u=gl_FragCoord.xy/R;vec2 p=vec2((u.x-.5)*R.x/R.y,u.y);
vec2 w=vec2(fb(p*1.3+vec2(T*.06,T*.03)+S),fb(p*1.3+vec2(4.-T*.05,9.)+S))-.5;
float up=(L*1.45-u.y)*.85+w.x*1.1*L;float g=smoothstep(-.15,1.1,up*.95+w.y*.4*L);
float m=smoothstep(.72,1.,L);g=min(g,mix(.56,1.,m));g=max(g,m*.86);
float r=h(floor(gl_FragCoord.xy/K)*.731+S);
gl_FragColor=vec4(ramp(g+(r-.5)*.34*smoothstep(0.,.35,g)*(1.-.5*g)),1);}`;

export type Ramp = number[][];

/** "#aabbcc,#…" (four colours) to numbers */
export const readRamp = (colours: string): Ramp =>
	colours.split(",").map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));

type Paint = (target: CanvasRenderingContext2D, smell: Ramp, level: number, time: number, seed?: number, grain?: number) => void;

let shared: Paint | null | undefined;

/** The painter, or null without WebGL (each piece then keeps its plain gradients). */
export function smellGrain(): Paint | null {
	if (shared === undefined) shared = create();
	return shared;
}

function create(): Paint | null {
	const board = document.createElement("canvas");
	const gl = board.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
	if (!gl) return null;
	const program = gl.createProgram()!;
	const add = (type: number, source: string) => {
		const shader = gl.createShader(type)!;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	};
	add(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}");
	add(gl.FRAGMENT_SHADER, FRAGMENT);
	gl.bindAttribLocation(program, 0, "a");
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	gl.enableVertexAttribArray(0);
	gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
	const at = (name: string) => gl.getUniformLocation(program, name);
	const uniform = { R: at("R"), T: at("T"), L: at("L"), S: at("S"), K: at("K"), smell: ["A", "B", "C", "D"].map(at) };

	return (target, smell, level, time, seed = 3.7, grain) => {
		const { width, height } = target.canvas;
		if (board.width < width) board.width = width;
		if (board.height < height) board.height = height;
		gl.viewport(0, 0, width, height);
		gl.uniform2f(uniform.R, width, height);
		gl.uniform1f(uniform.T, time);
		gl.uniform1f(uniform.L, level);
		gl.uniform1f(uniform.S, seed);
		gl.uniform1f(uniform.K, grain ?? Math.max(1, width / 390));
		smell.forEach((rgb, i) => gl.uniform3fv(uniform.smell[i], rgb));
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		target.drawImage(board, 0, board.height - height, width, height, 0, 0, width, height);
	};
}

/** Calls draw(seconds) about 30 times a second, only while the element can be seen. */
export function whileVisible(element: Element, draw: (time: number) => void) {
	let time = 0;
	let last = 0;
	let frame = 0;
	const tick = (now: number) => {
		frame = requestAnimationFrame(tick);
		if (now - last < 32) return;
		time += Math.min(0.1, (now - last) / 1000);
		last = now;
		draw(time);
	};
	new IntersectionObserver(([entry]) => {
		cancelAnimationFrame(frame);
		if (entry.isIntersecting) {
			last = performance.now();
			frame = requestAnimationFrame(tick);
		}
	}).observe(element);
}
