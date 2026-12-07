// Text that explains how the portfolio meets the rubric belongs in the assessment, not in the content.
const FORBIDDEN: readonly string[] = [
	'Koppeling LU1',
	'nog te checken',
	'Wat lever je op',
	'Gidsvragen',
	'ter review',
	'portfolio-criterium',
	'—'
];

/** Frontmatter is checked too, because titles and labels reach the visitor as well. */
export function checkEditorialRules(text: string): string[] {
	const errors: string[] = [];
	text.split('\n').forEach((line, index) => {
		const lower = line.toLowerCase();
		for (const phrase of FORBIDDEN) {
			if (lower.includes(phrase.toLowerCase())) errors.push(`line ${index + 1}: forbidden phrase "${phrase}"`);
		}
	});
	return errors;
}
