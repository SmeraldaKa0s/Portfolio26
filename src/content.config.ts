import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		category: z.string(),
		excerpt: z.string(),
		order: z.number(),
		// headline figures shown as a big-number strip under the cover (optional)
		stats: z.array(z.object({ value: z.string(), label: z.string(), note: z.string().optional() })).optional(),
		media: z.object({
			kind: z.enum(["image", "video"]).default("image"),
			ratio: z.string().default("8 / 5"),
			src: z.string().optional(),
			poster: z.string().optional(),
			// colour behind the video: the whole frame stays visible inside the box
			background: z.string().optional(),
		}),
	}),
});

export const collections = { projects };
