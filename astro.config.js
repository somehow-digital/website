import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import unocss from 'unocss/astro';
import { voidPlugin } from 'void';

export default defineConfig({
	adapter: cloudflare({
		configPath: './.void-wrangler.jsonc',
		imageService: 'passthrough',
	}),
	base: '/',
	fonts: [
		{
			cssVariable: '--font-gabarito',
			name: 'Gabarito',
			options: {
				variants: [
					{
						src: ['@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'],
						style: 'normal',
						weight: '400 900',
					},
				],
			},
			provider: fontProviders.local(),
		},
	],
	integrations: [
		unocss(),
		sitemap(),
	],
	output: 'static',
	session: false,
	site: 'https://somehow.digital/',
	trailingSlash: 'always',
	vite: {
		plugins: [
			voidPlugin(),
		],
	},
});
