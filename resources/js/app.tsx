import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { HelmetProvider } from 'react-helmet-async';

const appName = import.meta.env.VITE_APP_NAME || 'Cosmic Explorer';

createInertiaApp({
  title: (title) => `${title} - ${appName}`,
  resolve: (name) =>
    resolvePageComponent(
      `./pages/${name}.tsx`,
      import.meta.glob('./pages/**/*.tsx')
    ),
  setup({ el, App, props }) {
    const root = createRoot(el);
    root.render(
      <HelmetProvider>
        <App {...props} />
      </HelmetProvider>
    );
  },
  progress: {
    color: '#F8B803',
  },
});

