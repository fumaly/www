import { component, useHead, type Props } from 'jango-web';
import { Link } from 'jango-web/router';
import '@fontsource/rubik/latin-400.css';
import '@fontsource/rubik/latin-600.css';
import './app.css';

export default component(function App({ children }: Props) {
  // Global head: logo-derived icons and the black browser chrome color.
  useHead({
    meta: [
      { name: 'theme-color', content: '#000000' },
      { name: 'color-scheme', content: 'dark' },
      { name: 'msapplication-TileColor', content: '#000000' },
    ],
    link: [
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  });

  return (
    <div class="shell">
      <a class="skip-link" href="#main">
        Skip to content
      </a>
      <header class="site-header">
        <Link class="brand" href="/" aria-label="Fumaly home">
          <img src="/logo.png" width="60" height="64" alt="Fumaly" />
        </Link>
      </header>
      <main id="main">{children}</main>
      <footer>
        <p>
          © {new Date().getFullYear()}{' '}
          <a class="copyright" target="_blank" rel="noopener" href="https://fumaly.com">
            Fumaly
          </a>
        </p>
      </footer>
    </div>
  );
});
