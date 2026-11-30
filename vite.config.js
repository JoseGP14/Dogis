/**
 * vite.config.js
 * Configuración de Vite, la herramienta que procesa los archivos .jsx.
 */
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'inicio-menu', // Nombre de este plugin propio
    configureServer(server) {
      // Si entran a "/", los redirige (código 302) a Menu.html
      server.middlewares.use((req, res, next) => {
        if (req.url === '/') {
          res.writeHead(302, { Location: '/Menu.html' });
          return res.end();
        }
        next(); // Cualquier otra ruta continúa normalmente
      });
    }
  }],
  server: {
    open: '/Menu.html', // Con "npm run dev" abre el navegador en el menú
    proxy: {
      // Reenvía las peticiones /api al servidor Express (puerto 3000)
      '/api': 'http://localhost:3000'
    }
  }
});