import { t } from '../../i18n/index.ts';
import { timeRemainingS } from '../sim/enclosure.ts';
import { MAP_BLANK } from '../sim/map.ts';
import { CELL_H, CELL_W, GRID_X, GRID_Y, W, H, BombState, BombType, type GameState } from '../sim/types.ts';
import { BUD_COLORS, artCanvas, gradient, oval, paintBomb, paintBud, paintPower, rounded } from './modernArt.ts';

const DENSITY = 1.5;
const THEMES = [
  ['#e6f5dd', '#d2eac7', '#93b791', '#f3ab77', '#bc684b', 'seed'],
  ['#e8f0db', '#d5e5bc', '#8ca771', '#ecb988', '#ab785b', 'leaf'],
  ['#eaf8ff', '#cbeafa', '#84b7d3', '#ae9dea', '#7162c4', 'ice'],
  ['#fff1cb', '#f7ddb0', '#bd9d68', '#efa878', '#b86c43', 'sand'],
  ['#ecedf7', '#d8dcea', '#929ab3', '#f1b574', '#a56644', 'ore'],
  ['#fff2d9', '#f9e4c1', '#cba975', '#ee977e', '#c76b68', 'shell'],
  ['#eeebff', '#dbd6fb', '#9c94ce', '#8ee5cf', '#419a9b', 'orbit'],
  ['#f0e9f5', '#e2d3eb', '#a28bb4', '#f1b48b', '#ac685b', 'moon'],
  ['#dff8f2', '#c6ece8', '#73afaf', '#f699ad', '#be6586', 'bubble'],
  ['#e4f2da', '#ccdfbb', '#7fa288', '#ecb980', '#a97b45', 'sprout'],
  ['#ecf0f8', '#dbe3ef', '#8e9eb8', '#f8b480', '#b0755c', 'street'],
] as const;

type Paint = CanvasRenderingContext2D;
type Theme = typeof THEMES[number];
type Offset = [number, number] | null;

function drawImage(ctx: Paint, ink: HTMLCanvasElement, x: number, y: number): void {
  ctx.drawImage(ink, x, y, ink.width / DENSITY, ink.height / DENSITY);
}

function paintGround(ctx: Paint, theme: Theme): void {
  const [light, mid, dark, , , design] = theme;
  ctx.fillStyle = gradient(ctx, 0, 480, '#f8fbff', '#dce4f9');
  ctx.fillRect(0, 0, 640, 480);
  rounded(ctx, 13, 64, 614, 409, 15, dark);
  rounded(ctx, 13, 60, 614, 408, 15, '#ffffff');
  rounded(ctx, 17, 64, 606, 400, 12, mid);
  for (let row = 0; row < H; row++) for (let col = 0; col < W; col++) {
    const x = GRID_X + col * CELL_W;
    const y = GRID_Y + row * CELL_H;
    rounded(ctx, x + 0.5, y + 0.5, CELL_W - 1, CELL_H - 1, 5, (row + col) % 2 ? light : mid);
    if ((row * 7 + col * 11) % 13 < 3) paintMark(ctx, x + 20, y + 18, design);
  }
}

function paintMark(ctx: Paint, x: number, y: number, design: Theme[5]): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.34;
  const ink = '#ffffff';
  switch (design) {
    case 'leaf': case 'sprout':
      ctx.rotate(-0.5);
      oval(ctx, -3, -1, 6, 2.8, ink);
      oval(ctx, 3, 2, 5, 2, ink);
      break;
    case 'ice': case 'ore':
      ctx.rotate(Math.PI / 4);
      rounded(ctx, -3, -3, 6, 6, 1, ink);
      oval(ctx, 6, 4, 1.8, 1.8, ink);
      break;
    case 'orbit': case 'bubble': case 'moon':
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(-2, 0, 4.5, 0, Math.PI * (design === 'moon' ? 1.4 : 2));
      ctx.stroke();
      oval(ctx, 7, -3, 2, 2, ink);
      break;
    case 'sand': case 'shell': case 'street':
      rounded(ctx, -7, -3, 14, 1.5, 0.75, ink);
      rounded(ctx, -5, 1, 12, 1.5, 0.75, ink);
      break;
    default:
      oval(ctx, -4, -2, 2, 3, ink);
      oval(ctx, 3, 2, 2, 2.3, ink);
  }
  ctx.restore();
}

function paintTile(ctx: Paint, theme: Theme, solid: boolean): void {
  const [light, mid, dark, clay, edge, design] = theme;
  rounded(ctx, 2, 5, 36, 30, 8, '#1d304343');
  rounded(ctx, 2, 2, 35, 30, 8, solid ? dark : edge);
  rounded(ctx, 2, 1, 35, 25, 8, gradient(ctx, 1, 25, solid ? '#ffffff' : clay, solid ? mid : edge));
  rounded(ctx, 6, 4, 27, 18, 6, solid ? light : clay);
  if (solid) paintMark(ctx, 20, 13, design);
  else {
    rounded(ctx, 10, 11, 19, 5, 2.5, edge);
    rounded(ctx, 12, 10, 15, 2, 1, '#ffffff6e');
  }
}

function paintExtra(ctx: Paint, type: number, dir: number, tick: number): void {
  const colors = ['#3b9b86', '#7758cf', '#287eab', '#d8734c'];
  rounded(ctx, -15, -14, 30, 28, 9, '#ffffffbe');
  rounded(ctx, -12, -11, 24, 22, 7, colors[type]);
  ctx.save();
  if (type === 0 || type === 2) {
    ctx.rotate((dir + 3) * (Math.PI / 2));
    ctx.beginPath();
    ctx.moveTo(-6, -3);
    ctx.lineTo(0, 3);
    ctx.lineTo(6, -3);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    if (type === 2) rounded(ctx, -5, 6, 10, 2, 1, '#c5f0ff');
  } else if (type === 1) {
    oval(ctx, 0, 0, 8, 8, '#c8afff');
    oval(ctx, 0, 0, 4.5 + Math.sin(tick / 10), 5, '#49379e');
  } else {
    oval(ctx, 0, 0, 9, 7, '#ffcf85');
    oval(ctx, 0, 0, 6, 4.5, '#ffe8c0');
  }
  ctx.restore();
}

export class ModernArena {
  private readonly target = artCanvas(640, 480, DENSITY);
  private readonly sprites = new Map<string, HTMLCanvasElement>();
  private level = -1;
  private floor!: HTMLCanvasElement;
  private blocks: HTMLCanvasElement[] = [];

  get canvas(): HTMLCanvasElement { return this.target.canvas; }

  private sprite(key: string, w: number, h: number, paint: (ctx: Paint) => void): HTMLCanvasElement {
    const old = this.sprites.get(key);
    if (old) return old;
    const ctx = artCanvas(w, h, DENSITY);
    paint(ctx);
    this.sprites.set(key, ctx.canvas);
    return ctx.canvas;
  }

  private useLevel(level: number): void {
    if (this.level === level) return;
    this.level = level;
    const theme = THEMES[level] ?? THEMES[0];
    const floor = artCanvas(640, 480, DENSITY);
    paintGround(floor, theme);
    this.floor = floor.canvas;
    this.blocks = [true, false].map((solid) => {
      const tile = artCanvas(CELL_W, CELL_H, DENSITY);
      paintTile(tile, theme, solid);
      return tile.canvas;
    });
  }

  render(s: GameState, names: string[] = [], offsets: readonly Offset[] = [], playerY: readonly (number | undefined)[] = [],
    you = -1): void {
    this.useLevel(s.opts.level);
    const ctx = this.target;
    drawImage(ctx, this.floor, 0, 0);
    for (const extra of s.extras) {
      if (!extra.active || s.tiles[extra.cy * W + extra.cx] || (extra.type === 1 && !extra.gfx)) continue;
      ctx.save();
      ctx.translate(GRID_X + extra.cx * CELL_W + 20, GRID_Y + extra.cy * CELL_H + 18);
      paintExtra(ctx, extra.type, extra.dir, s.tick);
      ctx.restore();
    }
    for (let i = 0; i < s.tiles.length; i++) {
      const x = GRID_X + (i % W) * CELL_W;
      const y = GRID_Y + Math.floor(i / W) * CELL_H;
      const tile = s.tiles[i];
      if (tile) drawImage(ctx, this.blocks[tile === 1 ? 0 : 1], x, y);
      const power = s.powers[i];
      if (power.state === 2 && s.map[i] === MAP_BLANK) {
        const icon = this.sprite('power-' + power.type, 36, 36, (c) => { c.translate(18, 18); paintPower(c, power.type); });
        drawImage(ctx, icon, x + 2, y + Math.round(Math.sin(s.tick / 9 + i) * 2));
      }
      const flame = s.flames[i];
      if (flame.state) this.flame(x, y, flame.type, flame.age);
    }
    for (const bomb of s.bombs) {
      if (!bomb.active || bomb.state === BombState.HELD) continue;
      const size = bomb.dir & 1 ? CELL_W : CELL_H;
      const firstArc = bomb.bounce < 3;
      const lift = bomb.state === BombState.FLYING
        ? Math.sin(bomb.step * Math.PI / (firstArc ? size * 3 : size)) * s.opts.values[firstArc ? 660 : 661] : 0;
      const urgent = bomb.active === 1 && bomb.type !== BombType.TRIGGER && bomb.fuseLen - bomb.fuseElapsed < 750 && (s.tick % 13 < 7);
      this.bomb(bomb.x, bomb.y - lift - 13, bomb.type === BombType.JELLY ? 4 : bomb.colour, urgent, bomb.active === 2);
    }
    for (const alien of s.aliens) {
      if (!alien.active) continue;
      this.character(alien.x, alien.y, alien.type === 1 ? 4 : 6, alien.dir, alien.dying ? -1 : alien.anim, false);
    }
    const players = s.players.filter((p) => p.ctrl !== 0 && p.alive).sort((a, b) => a.y - b.y);
    for (const p of players) {
      const offset = offsets[p.index];
      const x = p.x + (offset?.[0] ?? 0);
      const y = (playerY[p.index] ?? p.y) + (offset?.[1] ?? 0);
      if (p.index === you) {
        oval(ctx, x, p.y - 3, 15, 6, '#5649cb');
        oval(ctx, x, p.y - 4, 11, 4, '#eeedff');
      }
      const color = p.flicker >= 0 ? p.flicker : s.pl.trueColoursMs ? p.index : p.colour;
      const blink = !p.walk && (s.tick + 47 * p.index) % 183 >= 176;
      this.character(x, y, color, p.dir, p.dying ? -1 : (p.walk ? s.tick : 0), p.invulnMs > 0, blink);
      if (p.held >= 0 && s.bombs[p.held]?.active) this.bomb(x, y - 40, s.bombs[p.held].colour);
    }
    this.hud(s, names);
  }

  private bomb(x: number, y: number, color: number, flash = false, dud = false): void {
    const ctx = this.target;
    const icon = this.sprite('bomb-' + color + '-' + flash, 36, 39, (c) => {
      c.translate(18, 22);
      c.scale(0.76, 0.76);
      paintBomb(c, color, flash);
    });
    if (dud) ctx.globalAlpha = 0.55;
    drawImage(ctx, icon, x - 18, y - 22);
    ctx.globalAlpha = 1;
  }

  private character(x: number, y: number, color: number, dir: number, time: number, shield: boolean, blink = false): void {
    const ctx = this.target;
    const stride = time > 0 ? Math.round(Math.sin(time / 3) * 2) * 1.4 : 0;
    const icon = this.sprite('bud-' + [color, dir, stride, blink].join('-'), 48, 62, (c) => {
      c.translate(24, 39);
      c.scale(0.71, 0.71);
      paintBud(c, color, dir, stride, blink);
    });
    if (shield) oval(ctx, x, y - 23, 22, 25, '#84b3ff6b');
    if (time < 0) ctx.globalAlpha = 0.46;
    drawImage(ctx, icon, x - 24, y - 59);
    ctx.globalAlpha = 1;
  }

  private flame(x: number, y: number, type: number, age: number): void {
    const ctx = this.target;
    const burst = type >= 8;
    const vertical = !burst && (type & 1) === 0;
    const w = burst || !vertical ? 40 : 24;
    const h = burst || vertical ? 36 : 22;
    ctx.globalAlpha = Math.max(0.52, 1 - age / 950);
    rounded(ctx, x + (40 - w) / 2, y + (36 - h) / 2, w, h, 10, '#fb8159');
    oval(ctx, x + 20, y + 18, w * 0.36, h * 0.37, '#ffc36c');
    oval(ctx, x + 20, y + 18, w * 0.24, h * 0.22, '#fff7c8');
    ctx.globalAlpha = 1;
  }

  private hud(s: GameState, names: string[]): void {
    const ctx = this.target;
    const roster = s.players.filter((p) => p.ctrl !== 0);
    const columns = roster.length > 5 ? 5 : Math.max(1, roster.length);
    const width = Math.min(135, 504 / columns - 5);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    roster.forEach((p, i) => {
      const x = 16 + (i % columns) * (width + 5);
      const y = roster.length > 5 ? 5 + Math.floor(i / columns) * 25 : 16;
      const [light, dark] = BUD_COLORS[p.colour] ?? BUD_COLORS[0];
      rounded(ctx, x, y, width, 21, 9, p.alive ? '#ffffff' : '#e9edf7');
      oval(ctx, x + 10, y + 10.5, 4.5, 4.5, gradient(ctx, y + 6, 9, light, dark));
      if (s.opts.teamPlay) oval(ctx, x + 10, y + 16, 2.4, 2.4, p.team === 1 ? '#e84762' : '#8499c4');
      ctx.fillStyle = p.alive ? '#263453' : '#64718c';
      ctx.font = '650 9px system-ui';
      ctx.fillText(names[p.index] || (p.ctrl === 1 ? t('CPU') : String(p.index + 1)), x + 18, y + 10.5, width - 47);
      ctx.textAlign = 'right';
      ctx.font = '750 9px system-ui';
      ctx.fillText(p.score + ' · ' + p.kills, x + width - 7, y + 10.5);
      ctx.textAlign = 'left';
    });
    rounded(ctx, 528, 10, 94, 33, 15, '#263554');
    const remaining = Math.max(0, timeRemainingS(s));
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.font = '750 17px system-ui';
    const clock = s.opts.playtime ? Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0') : '∞';
    ctx.fillText(clock, 575, 27);
    if (s.hurry.needsReset) {
      rounded(ctx, 537, 45, 76, 13, 6, '#fcd0ba');
      ctx.fillStyle = '#8a351d';
      ctx.font = '700 8px system-ui';
      ctx.fillText(t('Hurry!'), 575, 52);
    }
  }
}
