import { GoogleAnalytics } from '@next/third-parties/google';
import type { Metadata, Viewport } from 'next';
import { Open_Sans } from 'next/font/google';
import Layout from '../components/layouts/Layout/Layout';
import {
	AUTHOR,
	SITE_TITLE,
	SITE_URL,
	siteOpenGraph,
	structuredData,
} from '../lib/metadata';
import '../styles/globals.css';

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

const openSans = Open_Sans({
	subsets: ['latin'],
	weight: ['300', '400', '500', '600'],
	display: 'swap',
	variable: '--font-open-sans',
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: SITE_TITLE,
	authors: [{ name: AUTHOR, url: SITE_URL }],
	creator: AUTHOR,
	publisher: AUTHOR,
	openGraph: { ...siteOpenGraph, url: '/' },
};

export const viewport: Viewport = {
	themeColor: '#55FFFF',
};

// Each app is a parallel-route slot so its window stays mounted while another
// app's route is active (see components/layouts/Layout).
export default function RootLayout({
	children,
	explorer,
	notepad,
	terminal,
}: {
	children: React.ReactNode;
	explorer: React.ReactNode;
	notepad: React.ReactNode;
	terminal: React.ReactNode;
}) {
	return (
		<html lang="en" className={openSans.variable}>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(structuredData).replace(
							/</g,
							'\\u003c',
						),
					}}
				/>
				<Layout
					explorer={explorer}
					notepad={notepad}
					terminal={terminal}
				>
					{children}
				</Layout>
				{GA_ID && <GoogleAnalytics gaId={GA_ID} />}
			</body>
		</html>
	);
}
