import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react';
// Relative base makes the built app work at https://USER.github.io/REPOSITORY/.
export default defineConfig({base:'./',plugins:[react()]});
