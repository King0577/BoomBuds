import { render } from 'preact';
import { homeArtwork } from '../game/render/modernArt.ts';
import { t } from '../i18n/index.ts';
import './menu.css';
import './modern.css';

export interface Splash {
  progress(fraction: number): void;
  done(): void;
  showError(message: string): void;
}

export function showSplash(root: HTMLElement): Splash {
  let track: HTMLDivElement | null = null;
  let fill: HTMLDivElement | null = null;
  render(
    <>
      <div class="modern-backdrop" aria-hidden="true" />
      <div class="screen home">
        <img class="home-characters" src={homeArtwork()} alt="" />
        <div class="home-col">
          <h1 class="modern-wordmark">Boom <span>Buds</span></h1>
          <div class="splash-status">
            <span id="splash-label">{t('Loading…')}</span>
            <div class="splash-track" role="progressbar" aria-labelledby="splash-label" ref={(el) => { track = el; }}>
              <div class="splash-fill" ref={(el) => { fill = el; }} />
            </div>
          </div>
        </div>
      </div>
    </>,
    root,
  );
  return {
    progress(fraction) {
      const percent = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
      track?.setAttribute('aria-valuenow', String(percent));
      if (fill) fill.style.width = `${percent}%`;
    },
    done() {
      render(null, root);
      root.remove();
    },
    showError(message) {
      if (!root.isConnected) return;
      render(null, root);
      root.textContent = message;
    },
  };
}
