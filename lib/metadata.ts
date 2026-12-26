import type { Metadata } from 'next';

export const SITE_URL = 'https://www.kassq.dev';

export const AUTHOR = 'Kasperi Pohtinen';

export const SITE_TITLE = `${AUTHOR} (kassq) - Web developer from Tampere, Finland`;

/** schema.org data that ties the site, the name and the profiles together. */
export const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'WebSite',
			'@id': `${SITE_URL}/#website`,
			url: SITE_URL,
			name: 'Average Windows enjoyer',
			alternateName: ['kassq', 'kassq.dev'],
			inLanguage: 'en',
			publisher: { '@id': `${SITE_URL}/#person` },
		},
		{
			'@type': 'Person',
			'@id': `${SITE_URL}/#person`,
			name: AUTHOR,
			alternateName: 'kassq',
			url: SITE_URL,
			homeLocation: { '@type': 'Place', name: 'Tampere, Finland' },
			sameAs: [
				'https://github.com/KasperiP',
				'https://twitter.com/kpohtinen',
			],
		},
	],
};

// Next merges `openGraph` shallowly: a page's openGraph replaces the root
// layout's entirely, so every page has to spread these back in.
export const siteOpenGraph = {
	siteName: 'Average Windows enjoyer',
	type: 'website',
	images: ['/logo.webp'],
} satisfies Metadata['openGraph'];

type PageMetadata = {
	title: string;
	description: string;
	// Relative to SITE_URL, e.g. "/explorer/links".
	path: string;
};

export const pageMetadata = ({
	title,
	description,
	path,
}: PageMetadata): Metadata => ({
	title: `${title} - ${AUTHOR} (kassq)`,
	description,
	alternates: { canonical: path },
	openGraph: {
		...siteOpenGraph,
		title: `${title} - ${AUTHOR} (kassq)`,
		description,
		url: path,
	},
});
