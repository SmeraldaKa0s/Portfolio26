import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		category: z.string(),
		excerpt: z.string(),
		order: z.number(),
		// page layout: "default" is the long single column; "indice" adds a sticky section index on the left
		// (built from the ## headings of the Markdown, see components/CaseIndex.astro)
		layout: z.enum(["default", "indice"]).default("default"),
		// "locked": the case ends with a "Caso completo" index item and a password block (not wired to anything yet)
		fullCase: z.enum(["locked"]).optional(),
		// "video-first": the cover opens the page, centred and wide under the navbar, before title, excerpt and facts
		// (delete the line to go back to the default header)
		heroLayout: z.enum(["video-first"]).optional(),
		// index labels, separate from the ## headings (optional): the nav shows exactly these, in this order, each
		// linking to the h2 with that slug (Astro's heading slug, accents included). A ## not listed here belongs to
		// the previous listed item (scroll-spy keeps that item active while it is read). Absent: one item per ##.
		index: z.array(z.object({ label: z.string(), slug: z.string() })).optional(),
		// dev only: path of the same case on another branch/server; the dev badge links to it ("Ver versión de la otra rama")
		draftCompare: z.string().optional(),
		// headline figures shown as a big-number strip under the cover (optional)
		stats: z.array(z.object({ value: z.string(), label: z.string(), note: z.string().optional() })).optional(),
		// fact sheet under the cover: role, client, what I did… (optional; one or more lines per entry)
		facts: z.array(z.object({ label: z.string(), items: z.array(z.string()) })).optional(),
		// wide: every image of the project on the home is large, one under the other
		homeLayout: z.enum(["wide"]).optional(),
		// the other three images of the project on the home, in order (two side by side, then one wide);
		// an entry without src stays a placeholder
		// component: a live piece built in HTML instead of an image (see Work.astro for the names)
		gallery: z
			.array(
				z.object({
					src: z.string().optional(),
					alt: z.string().optional(),
					component: z.enum(["cuadra-forma-de-pago", "cuadra-tienda", "narices-calendario", "narices-lecturas"]).optional(),
				}),
			)
			.max(3)
			.optional(),
		// optional video at the top of the case study page (the home keeps using media)
		hero: z
			.object({ src: z.string(), poster: z.string().optional(), alt: z.string().optional(), ratio: z.string().optional(), sound: z.boolean().optional() })
			.optional(),
		media: z.object({
			kind: z.enum(["image", "video"]).default("image"),
			ratio: z.string().default("8 / 5"),
			src: z.string().optional(),
			poster: z.string().optional(),
			// colour behind the video: the whole frame stays visible inside the box
			background: z.string().optional(),
			// or a live component drawn in HTML instead of an image (Work.astro: shotComponents)
			component: z.enum(["cuadra-portada", "narices-portada"]).optional(),
		}),
	}),
});

// notes: a longer aside on one term of a case study, opened in a side drawer from a link in the text.
// Link from a case study with [the words](#nota-<file name>).
const notes = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
	schema: z.object({
		title: z.string(),
		// small label above the title, e.g. the project's name (optional)
		kicker: z.string().optional(),
	}),
});

export const collections = { projects, notes };
