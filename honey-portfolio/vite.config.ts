import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the site work from any address, such as username.github.io/portfolio/
export default defineConfig({ base: './', plugins: [react()] })
