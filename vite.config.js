import { defineConfig } from 'vite';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';

// Автоматически находим все program*.html файлы в папке programs
const programsDir = resolve(__dirname, 'programs');
const programFiles = fs.existsSync(programsDir)
	? fs.readdirSync(programsDir)
		.filter(file => file.startsWith('program') && file.endsWith('.html'))
		.reduce((acc, file) => {
			const name = file.replace('.html', '');
			acc[name] = resolve(programsDir, file);
			return acc;
		}, {})
	: {};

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
				...programFiles, // Все program*.html из папки programs
			},
		},
	},
	server: {
		host: '0.0.0.0',
		port: 3000,
	},
});