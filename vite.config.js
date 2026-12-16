import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Serve the Vercel functions in /api during `npm run dev`, so the admin panel
// and the ITKS feed behave locally the way they do on Vercel.
function vercelApiDev() {
  return {
    name: "vercel-api-dev",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const m = req.url && req.url.match(/^\/api\/([a-z0-9-]+)(?:\?|$)/i);
        if (!m) return next();
        try {
          const mod = await server.ssrLoadModule(`/api/${m[1]}.js`);
          let raw = "";
          for await (const chunk of req) raw += chunk;
          try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = raw; }
          res.status = code => { res.statusCode = code; return res; };
          res.send = body => res.end(body);
          await mod.default(req, res);
        } catch (e) {
          next(e);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), vercelApiDev()],
});
