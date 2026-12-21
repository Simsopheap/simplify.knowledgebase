import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';

/** PrimeNG Aura in Simplify green (#7cc50b, deep #65a30d). Dark mode: the class app-dark on <html>. */
const Simplify = definePreset(Aura, {
  semantic: {
    // no focus ring on buttons, inputs and menus (user, 2026-12-21)
    focusRing: { width: '0', style: 'none', color: 'transparent', offset: '0', shadow: 'none' },
    primary: {
      50: '#f8ffea',
      100: '#eefcd0',
      200: '#d9f4a2',
      300: '#bfe96b',
      400: '#a3db35',
      500: '#7cc50b',
      600: '#65a30d',
      700: '#4d7c0f',
      800: '#3f6212',
      900: '#365314',
      950: '#1a2e05',
    },
    colorScheme: {
      light: { primary: { color: '{primary.600}', contrastColor: '#ffffff', hoverColor: '{primary.700}', activeColor: '{primary.800}' } },
      dark: { primary: { color: '{primary.400}', contrastColor: '{surface.950}', hoverColor: '{primary.300}', activeColor: '{primary.200}' } },
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      // the window does not scroll (only #main does): the router only sends Scroll events, App moves #main
      withInMemoryScrolling({ anchorScrolling: 'disabled', scrollPositionRestoration: 'disabled' }),
      // a new page cross-fades, and the menu's green pill slides to the new item (styles.css: View transitions)
      withViewTransitions({ skipInitialTransition: true }),
    ),
    provideClientHydration(withEventReplay()),
    providePrimeNG({
      theme: {
        preset: Simplify,
        options: { darkModeSelector: '.app-dark', cssLayer: { name: 'primeng', order: 'theme, base, primeng' } },
      },
      ripple: false,
    }),
  ],
};
