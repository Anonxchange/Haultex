import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const HTML_DIR = path.resolve(__dirname, 'public/assets/aistudio');
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const DIST_DIR = path.resolve(__dirname, 'dist');

const CLEAN_FOOTER_HTML = `<div class="right-footer-content"><div class="pages-footer"><div class="title-pages-footer"><div class="text-xs">COMPANY</div></div><div class="menu-link footer"><a href="about.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">About Us</div></div></a><a href="about.html#why-choose-us" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Why Choose Us</div></div></a><a href="about.html#team" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Team</div></div></a><a href="contact.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Contact</div></div></a></div></div><div class="pages-footer"><div class="title-pages-footer"><div class="text-xs">QUICK LINKS</div></div><div class="menu-link footer"><a href="service.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Service</div></div></a><a href="preview.html#pricing" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Pricing</div></div></a><a href="blog.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Blog</div></div></a><a href="contact.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Contact</div></div></a></div></div><div class="pages-footer"><div class="title-pages-footer"><div class="text-xs">SERVICES</div></div><div class="menu-link footer"><a href="service.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Road Freight</div></div></a><a href="service.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Sea Freight</div></div></a><a href="service.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Air Freight</div></div></a><a href="service.html" class="link-menu-footer w-inline-block"><div class="link-footer"><div class="text-sm">Custom clearance</div></div></a></div></div></div></div>`;

function prepareHtml(
  filename: string,
  options?: { isTracking?: boolean; isContact?: boolean; isHome?: boolean; isAbout?: boolean }
): string {
  const filePath = path.join(HTML_DIR, filename);
  let html = fs.readFileSync(filePath, 'utf8');

  // Add real anchor targets for Pricing, Why Choose Us, and Team
  if (options?.isHome) {
    html = html.replace(
      '<section class="main-section pure-white">',
      '<section id="pricing" class="main-section pure-white">'
    );
  }
  if (options?.isAbout) {
    html = html
      .replace(
        '<section class="main-section usp">',
        '<section id="why-choose-us" class="main-section usp">'
      )
      .replace(
        '<section class="main-section who-we-are">',
        '<section id="team" class="main-section who-we-are">'
      );
  }

  // Clean Desktop Header: remove only the "Pages" dropdown, point Pricing to preview.html#pricing, add Blog
  html = html
    .replace(
      /<div class="dropdown-wrap">[\s\S]*?<\/nav><\/div><\/div>/,
      '<a href="blog.html" class="link-wrap w-inline-block"><div class="link-menu-wrap"><div class="text-sm">Blog</div></div></a>'
    )
    .replace(
      /<a href="#"([^>]*)><div class="link-menu-wrap"><div class="text-sm">Pricing<\/div><\/div><\/a>/g,
      '<a href="preview.html#pricing"$1><div class="link-menu-wrap"><div class="text-sm">Pricing</div></div></a>'
    );

  // Clean Mobile Header: remove only the extra CMS/Utility/Template link groups; point Pricing to preview.html#pricing
  html = html
    .replace(
      /<a href="#"([^>]*)><div class="link-wrap navbar([^"]*)"><div class="text-sm">Pricing<\/div><\/div><\/a>/g,
      '<a href="preview.html#pricing"$1><div class="link-wrap navbar$2"><div class="text-sm">Pricing</div></div></a>'
    )
    .replace(
      /<div class="menu-contact-in[^>]*><div class="title-menu-in[^>]*><div class="text-s">CMS Pages<\/div>[\s\S]*?(?=<\/div><div class="footer-nav-in)/,
      ''
    );

  // Clean Footer Links ONLY: replace .right-footer-content columns while keeping all assets, logos, and scripts untouched
  html = html.replace(
    /<div class="right-footer-content">[\s\S]*?<\/div><\/div>(?=<div class="credit-link-footer">)/,
    CLEAN_FOOTER_HTML
  );

  if (options?.isTracking) {
    html = html.replace(
      /<script>\(function\(\)\{var DATA=\{"HTX-482910":[\s\S]*?\}\)\(\);<\/script>/,
      '<script src="/tracking-bridge.js"></script>'
    );
    if (!html.includes('/tracking-bridge.js')) {
      html = html.replace('</body>', '<script src="/tracking-bridge.js"></script></body>');
    }
  }

  if (options?.isContact) {
    html = html.replace('</body>', '<script src="/contact-bridge.js"></script></body>');
  }

  return html;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);

  const pages = {
    home: prepareHtml('preview_c8a72b7b.html', { isHome: true }),
    about: prepareHtml('about_30e359a0.html', { isAbout: true }),
    service: prepareHtml('service_d482b2f7.html'),
    tracking: prepareHtml('tracking_97d9a16b.html', { isTracking: true }),
    blog: prepareHtml('blog_338606d6.html'),
    contact: prepareHtml('contact_fb564ed4.html', { isContact: true }),
  };

  const sendHtml = (html: string) => (_req: Request, res: Response) => {
    res.status(200);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.send(html);
  };

  app.use(
    express.static(PUBLIC_DIR, {
      index: false,
      dotfiles: 'allow',
    })
  );

  app.get(['/', '/preview.html', '/preview'], sendHtml(pages.home));
  app.get(['/about.html', '/about'], sendHtml(pages.about));
  app.get(
    ['/service.html', '/service', '/services', '/single-service', '/single-service/*splat'],
    sendHtml(pages.service)
  );
  app.get(['/tracking.html', '/tracking'], sendHtml(pages.tracking));
  app.get(['/blog.html', '/blog', '/post', '/post/*splat'], sendHtml(pages.blog));
  app.get(['/contact.html', '/contact'], sendHtml(pages.contact));

  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.join(DIST_DIR, 'index.html'));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);

    app.get(['/admin', '/admin/*splat'], async (req, res, next) => {
      try {
        const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    app.use(express.static(DIST_DIR, { index: false }));
    app.use('/src/assets', express.static(path.join(DIST_DIR, 'src/assets')));

    app.get(['/admin', '/admin/*splat'], (_req, res) => {
      res.status(200).sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Haultrex server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
