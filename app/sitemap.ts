import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/metadata';

// Only pages with content of their own; the empty joke folders (Downloads,
// Music...) and views that just link to other folders are left out.
const PATHS = [
	'',
	'/notepad/about',
	'/explorer/projects',
	'/explorer/tools',
	'/explorer/podcasts',
	'/explorer/links',
	'/explorer/pictures',
	'/explorer/videos',
	'/terminal',
];

export default function sitemap(): MetadataRoute.Sitemap {
	return PATHS.map((path) => ({ url: `${SITE_URL}${path}` }));
}
