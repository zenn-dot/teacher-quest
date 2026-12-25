import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base: the build works on any static host, including sub-folders.
export default defineConfig({ base: './', plugins: [vue()] })
