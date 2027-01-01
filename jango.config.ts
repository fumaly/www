import { defineConfig } from 'jango-web';

export default defineConfig({
  app: {
    name: 'Fumaly',
    description: 'Fumaly is a software company that builds open-source developer tools.',
  },
  dev: { port: 3000 },
  server: { port: 3000 },
});
