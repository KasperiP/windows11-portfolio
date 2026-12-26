import type { Metadata } from 'next';
import { SITE_TITLE, siteOpenGraph } from '../lib/metadata';

const description =
	"Kasperi Pohtinen's (kassq) portfolio, built as a Windows 11 desktop. See my projects, like Viivalla, Lukittu, Avainasiakirjat and Tampere 3D. I do some coding sometimes.";

export const metadata: Metadata = {
	title: SITE_TITLE,
	description,
	alternates: { canonical: '/' },
	openGraph: {
		...siteOpenGraph,
		title: SITE_TITLE,
		description,
		url: '/',
	},
};

// The desktop itself (icons, taskbar) lives in the root Layout so it stays
// mounted under every window; this route only carries the metadata for /.
export default function Home() {
	return null;
}
