import { mkdir, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = createInterface({ input, output });

function slugify(value) {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/ñ/g, "n")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

function quote(value) {
	return JSON.stringify(value);
}

try {
	const languageAnswer = (await rl.question("Languages (both/en/es) [both]: "))
		.trim()
		.toLowerCase();
	const languages = languageAnswer === "en" || languageAnswer === "es"
		? [languageAnswer]
		: languageAnswer === "" || languageAnswer === "both"
			? ["en", "es"]
			: null;
	if (!languages) throw new Error("Choose both, en, or es.");

	const today = new Date().toLocaleDateString("en-CA");
	const date =
		(await rl.question(`Publication date (YYYY-MM-DD) [${today}]: `)).trim() ||
		today;
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
		throw new Error("Enter a valid date in YYYY-MM-DD format.");
	}
	const [year, month, day] = date.split("-");
	const time = (await rl.question("Publication time (HH:mm) [10:00]: ")).trim() || "10:00";
	if (!/^\d{2}:\d{2}$/.test(time)) throw new Error("Enter the time as HH:mm.");
	const [hour, minute] = time.split(":").map(Number);
	if (hour > 23 || minute > 59) throw new Error("Enter a valid 24-hour time.");
	const offset = (await rl.question("UTC offset [+01:00]: ")).trim() || "+01:00";
	if (!/^[+-](?:0\d|1[0-4]):[0-5]\d$/.test(offset)) throw new Error("Enter a UTC offset such as +01:00.");

	let englishSlug = "";
	for (const language of languages) {
		const title = (await rl.question(`${language.toUpperCase()} title: `)).trim();
		if (!title) throw new Error("Title cannot be empty.");
		const suggestedSlug = slugify(title);
		const slug = (await rl.question(`${language.toUpperCase()} slug [${suggestedSlug}]: `)).trim() || suggestedSlug;
		if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("Use lowercase letters, numbers, and single hyphens in slugs.");
		if (language === "en") englishSlug = slug;
		else if (!englishSlug) englishSlug = (await rl.question("Slug of the English version [none]: ")).trim() || "none";
		const description = (await rl.question(`${language.toUpperCase()} description (optional): `)).trim();
		const tagsInput = (await rl.question(`${language.toUpperCase()} tags, comma-separated (optional): `)).trim();
		const tags = tagsInput ? tagsInput.split(",").map((tag) => tag.trim()).filter(Boolean) : [];
		const folder = `src/content/posts/${language}/_${year}-${month}`;
		const path = `${folder}/${day}-${slug}.md`;
		const body = [
			"---",
			"author: Guillermo Brachetta",
			`title: ${quote(title)}`,
			`description: ${quote(description)}`,
			`slug: ${slug}`,
			...(language === "es"
				? [`translationOf: ${englishSlug}`]
				: languages.length === 1
					? ["translationOf: none"]
					: []),
			`pubDatetime: ${date}T${time}:00${offset}`,
			"featured: false",
			"draft: true",
			...(tags.length ? ["tags:", ...tags.map((tag) => `  - ${quote(tag)}`)] : ["tags: []"]),
			`ogImage: ../../../../assets/images/${year}-${month}/${day}.png`,
			"---",
			"",
			`![Image](@/assets/images/${year}-${month}/${day}.png)`,
			"",
			"",
		].join("\n");
		await mkdir(folder, { recursive: true });
		await writeFile(path, body, { flag: "wx" });
		process.stdout.write(`Created ${path}\n`);
	}
} catch (error) {
	process.stderr.write(`${error.message}\n`);
	process.exitCode = 1;
} finally {
	rl.close();
}
