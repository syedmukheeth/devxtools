/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				background: '#0a0a0a',
				surface: '#111111',
				border: '#1e1e1e',
				primary: '#00ff88',
				secondary: '#0ea5e9',
				textprimary: '#f0f0f0',
				textmuted: '#666666',
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
				mono: ['JetBrains Mono', 'monospace'],
			},
		},
	},
	plugins: [],
}
