import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
	plugins: [tailwindcss()],
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				docs: resolve(__dirname, 'docs.html'),
				contacts: resolve(__dirname, 'contacts.html'),
			},
		},
	},
});
