import type { SectionId } from './model.ts';

interface SectionDefinition {
	id: SectionId;
	number: string | null;
	label: string;
	short: string;
}

/** Navigation order. Labels are shown to the visitor. */
export const SECTIONS: readonly SectionDefinition[] = [
	{ id: 'start', number: null, label: 'Start', short: 'Start' },
	{ id: '1', number: '1', label: 'Gesprekken met de bedrijfsbegeleider', short: 'Gesprekken' },
	{ id: '2', number: '2', label: 'Leerdoelen en plan', short: 'Leerdoelen' },
	{ id: '3', number: '3', label: 'Bewijs van groei', short: 'Bewijs' },
	{ id: '4', number: '4', label: 'Feedback en intervisie', short: 'Feedback' },
	{ id: '5', number: '5', label: 'Software ontwikkeling in het bedrijf', short: 'Softwareontwikkeling' },
	{ id: 'bijlagen', number: null, label: 'Bijlagen', short: 'Bijlagen' }
];

export function findSection(id: string): SectionDefinition | undefined {
	return SECTIONS.find((section) => section.id === id);
}

export function sectionHeading(section: SectionDefinition): string {
	return section.number ? `${section.number} · ${section.label}` : section.label;
}

const SERIES_NAMES: Readonly<Record<string, string>> = {
	weeklussen: 'Weeklussen',
	peillussen: 'Peillussen'
};

export function seriesName(series: string): string {
	return SERIES_NAMES[series] ?? series.charAt(0).toUpperCase() + series.slice(1);
}

/** The series whose pages get a "Genoemd in" list. */
export const WEEK_SERIES = 'weeklussen';
