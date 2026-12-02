import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Ignore resume directory and office temp files so Word/PDF exports never trigger EBUSY
      ignored: ['**/public/resume/**', '**/*.docx', '**/*.tmp', '**/~$*'],
    },
  },
});
