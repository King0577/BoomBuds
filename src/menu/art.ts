import type { Game } from '../app/Game.ts';
import { createGame, roundStart, step, flattenValues, type MatchConfig } from '../game/sim/sim.ts';
import { FrameCtx } from '../game/sim/ctx.ts';
import { AnimDB } from '../game/sim/anims.ts';
import { ModernArena } from '../game/render/ModernArena.ts';
import { BUD_COLORS, budPortrait, homeArtwork, powerPortrait } from '../game/render/modernArt.ts';
import { POWER_NAMES } from '../game/sim/powers.ts';
export { LEVEL_COUNT as ARENA_COUNT } from '../game/levels.ts';

/** Menu portraits, guide icons and previews use the same artwork as the modern round. */
export class MenuArt {
  readonly powers = Object.fromEntries(POWER_NAMES.map((name, type) => [name, powerPortrait(type)]));
  readonly bombers = BUD_COLORS.map((_, color) => budPortrait(color));
  readonly home = homeArtwork();
  private readonly arenas = new Map<number, Promise<string>>();
  private readonly game: Game;
  private preview: ModernArena | null = null;

  constructor(game: Game) {
    this.game = game;
  }

  arena(level: number): Promise<string> {
    let picture = this.arenas.get(level);
    if (!picture) {
      picture = Promise.resolve().then(() => this.drawArena(level));
      this.arenas.set(level, picture);
    }
    return picture;
  }

  private drawArena(level: number): string {
    const app = this.game.app;
    const scheme = app.text.schemes.find((s) => s.file === 'BASIC.SCH') ?? app.text.schemes[0];
    const cfg: MatchConfig = {
      slots: Array.from({ length: 10 }, (_, i) => ({ ctrl: i < 4 ? 2 : 0, team: i & 1 })),
      values: flattenValues(app.text.values),
      scheme,
      extras: app.text.extras,
      levelno: level,
      numToWin: 3,
      winByKills: 0,
      teamPlay: 0,
      randomStart: 0,
      enclosementDepth: 1,
      conveyorSpeed: 1,
      stompedBombsDetonate: 1,
      diseasesDestroyable: 1,
      playtime: 150,
      netMode: 0,
      goldWinner: -1,
      goldPrize: -1,
      attract: 0,
      seed: 20261012 + level,
    };
    const s = createGame(cfg);
    roundStart(s, cfg.scheme, cfg.extras);
    step(s, new FrameCtx(new AnimDB(app.gfx.sprites.seqs)), new Uint8Array(11));
    const arena = this.preview ??= new ModernArena();
    arena.render(s);
    const out = document.createElement('canvas');
    out.width = 480;
    out.height = 320;
    const ctx = out.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(arena.canvas, 15, 90, 930, 622, 0, 0, out.width, out.height);
    return out.toDataURL('image/webp', 0.9);
  }
}
