import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
	base: 'https://pages.gl.guap.ru/user46953/fdpo-inst-page/',
	plugins: [tailwindcss()],
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				docs: resolve(__dirname, 'docs.html'),
				contacts: resolve(__dirname, 'contacts.html'),
				courses: resolve(__dirname, 'courses.html'),
				corp: resolve(__dirname, 'corp.html'),
				program: resolve(__dirname, 'program1.html'),
			},
		},
	},
	server: {
		host: '0.0.0.0',
		port: 3000,
	},
});
