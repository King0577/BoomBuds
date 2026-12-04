import { App } from './app/App.ts';
import { Game } from './app/Game.ts';
import { setupOrientationOverlay } from './engine/mobile.ts';
import artUrl from './menu/art/home-bg.webp';
import { watchForUpdates } from './app/update.ts';
import { importFromOldSite } from './app/originMove.ts';
import { language, t } from './i18n/index.ts';
import { originalMenus } from './app/modes.ts';
import { showSplash, type Splash } from './menu/splash.tsx';

// settings and schemes carried over from the game's old address, before anything reads them
importFromOldSite();
document.documentElement.lang = language;
if (language === 'en') {
  const manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
  if (manifest) manifest.href = `${import.meta.env.BASE_URL}manifest.en.webmanifest`;
}

const bootStatus = document.getElementById('boot')!;
let splash: Splash | null = null;

async function boot(): Promise<void> {
  // a page served from the browser's cache right after a release reloads before anything else
  watchForUpdates();
  const canvas = document.getElementById('game') as HTMLCanvasElement;
  const app = new App(canvas);
  if (!originalMenus(app.settings) && !new URLSearchParams(location.search).has('bench')) {
    splash = showSplash(bootStatus);
  }
  await app.init();
  if (!splash) bootStatus.remove();
  setupOrientationOverlay(artUrl);
  if (app.isTouch) app.setTouchMode(true);
  const game = new Game(app);
  // debugging / automated tests
  (window as unknown as { __boombuds: unknown }).__boombuds = { app, game };
  await game.run(splash);
}

boot().catch((e) => {
  console.error(e);
  const message = t('Error: {0}', e instanceof Error ? e.message : String(e));
  if (splash) splash.showError(message);
  else if (bootStatus.isConnected) bootStatus.textContent = message;
});
