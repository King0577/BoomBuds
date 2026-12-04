type Paint = CanvasRenderingContext2D;
type Ink = string | CanvasGradient;

export const BUD_COLORS = [
  ['#f6faff', '#b8cee5'], ['#263653', '#131c2f'], ['#ff888c', '#e94268'],
  ['#77aaff', '#3e6adf'], ['#53e5af', '#1aa77e'], ['#ffe087', '#e49a38'],
  ['#bf9dff', '#8855d8'], ['#ffb2da', '#dc6eac'], ['#79ddeb', '#339dbf'],
  ['#ffc095', '#e98250'],
] as const;

const BUD_DETAILS = [
  ['#badbff', 'capsule', 'smile'], ['#9c9efa', 'fins', 'focused'], ['#ffe59b', 'ears', 'happy'],
  ['#b4f6ff', 'antenna', 'smile'], ['#e6ff9a', 'sprout', 'happy'], ['#fff5c9', 'fins', 'happy'],
  ['#e9d2ff', 'ears', 'focused'], ['#ffe8f7', 'antenna', 'happy'], ['#cdfaff', 'twin', 'smile'],
  ['#ffeab2', 'capsule', 'focused'],
] as const;

export function artCanvas(w: number, h: number, density = 2): Paint {
  const canvas = document.createElement('canvas');
  canvas.width = w * density;
  canvas.height = h * density;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(density, density);
  return ctx;
}

export function gradient(ctx: Paint, y: number, h: number, top: string, bottom: string): CanvasGradient {
  const ink = ctx.createLinearGradient(0, y, 0, y + h);
  ink.addColorStop(0, top);
  ink.addColorStop(1, bottom);
  return ink;
}

export function rounded(ctx: Paint, x: number, y: number, w: number, h: number, r: number, ink: Ink): void {
  // Arc joins work on TV WebViews that predate CanvasRenderingContext2D.roundRect.
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = ink;
  ctx.fill();
}

export function oval(ctx: Paint, x: number, y: number, w: number, h: number, ink: Ink): void {
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();
}

function paintHelmetTop(ctx: Paint, design: typeof BUD_DETAILS[number][1], light: string, dark: string, accent: string): void {
  const trim = gradient(ctx, -51, 15, accent, dark);
  switch (design) {
    case 'ears':
      for (const side of [-1, 1]) {
        oval(ctx, side * 18, -40, 9, 10, trim);
        oval(ctx, side * 18, -42, 4.5, 5.5, '#fff8');
      }
      break;
    case 'fins':
    case 'sprout':
      ctx.save();
      ctx.translate(design === 'sprout' ? 0 : -7, -42);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.rotate(side * 0.65);
        oval(ctx, 0, -6, 4.5, 8, side === 1 ? accent : light);
        ctx.restore();
      }
      ctx.restore();
      break;
    case 'antenna':
    case 'twin': {
      const stems = design === 'twin' ? [-15, 15] : [14];
      for (const x of stems) {
        rounded(ctx, x - 2, -47, 4, 11, 2, dark);
        oval(ctx, x, -47, 5.5, 5.5, trim);
        oval(ctx, x - 1.2, -49, 1.7, 1.4, '#ffffffe0');
      }
      break;
    }
    default:
      rounded(ctx, -12, -48, 24, 12, 6, trim);
      rounded(ctx, -8, -47, 16, 3, 1.5, '#ffffff90');
  }
}

export function paintBud(ctx: Paint, color: number, dir = 2, stride = 0, blink = false): void {
  const [light, dark] = BUD_COLORS[color] ?? BUD_COLORS[0];
  const [accent, design, mood] = BUD_DETAILS[color] ?? BUD_DETAILS[0];
  oval(ctx, 0, 27, 23, 5, '#263c5f26');
  oval(ctx, 0, 26, 18, 3, '#263c5f1c');
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 10, 17 + side * stride);
    ctx.rotate(side * -0.16);
    rounded(ctx, -7, -3, 14, 13, 6, gradient(ctx, -3, 13, light, dark));
    rounded(ctx, -6, 6, 12, 3, 1.5, '#182b5844');
    oval(ctx, -1, 3, 3.5, 1.3, '#ffffff65');
    ctx.restore();
    oval(ctx, side * 22, 5 - side * stride / 2, 6.5, 8, gradient(ctx, 0, 13, light, dark));
    oval(ctx, side * 24, 3 - side * stride / 2, 2, 3, '#ffffff45');
  }
  rounded(ctx, -20, -7, 40, 27, 12, gradient(ctx, -7, 27, light, dark));
  rounded(ctx, -12, 6, 24, 11, 5.5, '#14274a42');
  rounded(ctx, -10, 6, 20, 9, 4.5, gradient(ctx, 6, 9, '#ffffffb0', '#ffffff22'));
  for (const x of [-4, 0, 4]) oval(ctx, x, 11, 1.25, 1.25, x === 0 ? accent : '#ffffff9c');

  ctx.save();
  ctx.translate(0, -Math.abs(stride) / 2);
  paintHelmetTop(ctx, design, light, dark, accent);
  rounded(ctx, -29, -41, 58, 49, 22, gradient(ctx, -41, 49, accent, dark));
  rounded(ctx, -27.5, -40, 55, 45, 21, gradient(ctx, -40, 45, light, dark));
  const sheen = ctx.createRadialGradient(-12, -36, 1, -10, -36, 32);
  sheen.addColorStop(0, '#ffffffa6');
  sheen.addColorStop(0.48, '#ffffff2b');
  sheen.addColorStop(1, '#ffffff00');
  rounded(ctx, -27.5, -40, 55, 45, 21, sheen);
  ctx.save();
  ctx.translate(-11, -33);
  ctx.rotate(-0.24);
  oval(ctx, 0, 0, 9, 2.4, '#ffffff8c');
  oval(ctx, 11, 1.1, 2.3, 1.2, '#ffffff5c');
  ctx.restore();
  for (const side of [-1, 1]) {
    oval(ctx, side * 25.5, -12, 5, 8, gradient(ctx, -18, 14, light, dark));
    oval(ctx, side * 26, -11, 2.5, 4, '#14274a55');
    oval(ctx, side * 26, -12, 1.5, 2.1, accent);
  }
  if (dir === 0) {
    rounded(ctx, -13, -24, 26, 20, 8, '#21345137');
    rounded(ctx, -11, -24, 22, 17, 7, '#e1edff67');
    for (const x of [-5, 0, 5]) rounded(ctx, x - 1, -21, 2, 7, 1, dark);
    rounded(ctx, -5, -11, 10, 2, 1, accent);
  } else {
    ctx.translate(dir === 1 ? 4 : dir === 3 ? -4 : 0, 0);
    const w = dir === 2 ? 43 : 39;
    rounded(ctx, -w / 2, -27, w, 28, 13, gradient(ctx, -27, 28, '#243150ad', accent));
    rounded(ctx, -w / 2 + 1.5, -25.5, w - 3, 25, 11.5, gradient(ctx, -25.5, 25, '#314566', '#101831'));
    oval(ctx, -5, -22, 10.5, 1.5, '#a5d5ff3d');
    for (const side of [-1, 1]) {
      const x = side * 8;
      oval(ctx, side * 13, -10, 2.8, 1.35, '#ff94a2a8');
      if (blink) {
        rounded(ctx, x - 3, -15, 6, 1.8, 0.9, accent);
      } else {
        const height = mood === 'happy' ? 4 : 4.9;
        oval(ctx, x, -14.5, 3.35, height, gradient(ctx, -19, 10, '#ffffff', accent));
        oval(ctx, x - 0.8, -16, 1.2, 1.55, '#ffffff');
        if (mood === 'focused') rounded(ctx, x - 3.1, -19.5, 6, 1.6, 0.8, '#657c9e');
      }
    }
    ctx.beginPath();
    ctx.moveTo(-2.8, -8);
    ctx.quadraticCurveTo(0, mood === 'happy' ? -2.2 : -4.8, 2.8, -8);
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = accent;
    ctx.stroke();
  }
  ctx.restore();
}

export function paintBomb(ctx: Paint, color: number, alarm = false): void {
  const [light, dark] = BUD_COLORS[color] ?? BUD_COLORS[1];
  oval(ctx, 0, 14, 21, 6, '#2524473b');
  oval(ctx, 0, -1, 20, 19, gradient(ctx, -20, 38, '#485576', '#161d3b'));
  rounded(ctx, -13, 0, 26, 10, 5, alarm ? '#ffca70' : dark);
  rounded(ctx, -9, 2, 18, 3, 1.5, alarm ? '#fff4b3' : light);
  oval(ctx, -7, -10, 7, 3, '#ffffff5d');
  ctx.beginPath();
  ctx.moveTo(0, -17);
  ctx.quadraticCurveTo(3, -32, 14, -26);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#f5ad5b';
  ctx.lineCap = 'round';
  ctx.stroke();
  oval(ctx, 15, -25, 4, 4, '#fff0a8');
}

export const POWER_ART = [
  ['#4674e7', '+'], ['#ec633b', 'flame'], ['#9056c7', 'skull'], ['#138c91', 'boot'],
  ['#438adb', 'skate'], ['#d64980', 'punch'], ['#9165e6', 'grab'], ['#5277cc', 'line'],
  ['#be7b17', 'flame'], ['#bf5667', 'wave'], ['#238f76', 'jelly'], ['#8355a5', 'triple'],
  ['#575ed9', '?'], ['#88735b', 'clog'],
] as const;

export function paintPower(ctx: Paint, type: number): void {
  const [ink, glyph] = POWER_ART[type] ?? POWER_ART[12];
  rounded(ctx, -15, -13, 30, 29, 9, '#22345636');
  rounded(ctx, -15, -16, 30, 29, 9, gradient(ctx, -16, 29, '#ffffff', '#ebeffc'));
  oval(ctx, 0, -2, 10.5, 10.5, ink);
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  switch (glyph) {
    case 'flame':
      ctx.moveTo(1, -10);
      ctx.quadraticCurveTo(2, -4, 5, -5);
      ctx.quadraticCurveTo(9, 5, 0, 6);
      ctx.quadraticCurveTo(-9, 5, -5, -3);
      ctx.quadraticCurveTo(-2, 0, 1, -10);
      ctx.fill();
      break;
    case 'boot': case 'skate': case 'clog':
      ctx.moveTo(-4, -7);
      ctx.lineTo(1, -7);
      ctx.lineTo(2, -1);
      ctx.quadraticCurveTo(7, -1, 7, 3);
      ctx.lineTo(-5, 3);
      ctx.stroke();
      if (glyph === 'skate') {
        oval(ctx, -3, 6, 1.5, 1.5, '#fff');
        oval(ctx, 4, 6, 1.5, 1.5, '#fff');
      }
      break;
    case 'skull': case 'triple':
      oval(ctx, 0, -3, 6.5, 5.5, '#fff');
      rounded(ctx, -4, -3, 8, 8, 2, '#fff');
      oval(ctx, -2.4, -3, 1.4, 1.6, ink);
      oval(ctx, 2.4, -3, 1.4, 1.6, ink);
      if (glyph === 'triple') oval(ctx, 0, 1.4, 1.2, 1.4, ink);
      break;
    case 'grab': case 'punch':
      rounded(ctx, -5, -5, 10, 10, 3, '#fff');
      for (let i = 0; i < 3; i++) rounded(ctx, i * 3.3 - 5, -8, 2.5, 6, 1.2, '#fff');
      if (glyph === 'grab') oval(ctx, -6.5, 0, 2, 3, '#fff');
      break;
    case 'wave':
      ctx.arc(0, 4, 8, 3.9, 5.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 4, 4.5, 3.9, 5.5);
      ctx.stroke();
      oval(ctx, 0, 4, 1.3, 1.3, '#fff');
      break;
    case 'line':
      for (let i = -1; i <= 1; i++) oval(ctx, i * 5, -2, 1.8, 1.8, '#fff');
      break;
    case 'jelly':
      rounded(ctx, -6, -7, 12, 11, 4, '#fff');
      oval(ctx, -2, -3, 1, 1.4, ink);
      oval(ctx, 2, -3, 1, 1.4, ink);
      break;
    default:
      ctx.font = '800 16px system-ui';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(glyph, 0, -1);
  }
}

export function budPortrait(color: number): string {
  const ctx = artCanvas(68, 86);
  ctx.translate(34, 53);
  paintBud(ctx, color);
  return ctx.canvas.toDataURL();
}

export function powerPortrait(type: number): string {
  const ctx = artCanvas(36, 36);
  ctx.translate(18, 18);
  paintPower(ctx, type);
  return ctx.canvas.toDataURL();
}

let homeImage: string | undefined;

export function homeArtwork(): string {
  if (homeImage) return homeImage;
  const ctx = artCanvas(650, 570, 1.5);
  const halo = ctx.createRadialGradient(332, 276, 40, 332, 276, 293);
  halo.addColorStop(0, '#e2d9fc');
  halo.addColorStop(0.67, '#e7e3fe');
  halo.addColorStop(1, '#eae7ff00');
  oval(ctx, 332, 276, 293, 275, halo);
  ctx.save();
  ctx.translate(325, 442);
  oval(ctx, 0, 22, 251, 65, '#44579720');
  oval(ctx, 0, 8, 246, 64, gradient(ctx, -56, 128, '#c0b3f0', '#9d8dde'));
  oval(ctx, 0, -7, 246, 60, gradient(ctx, -67, 120, '#ffffff', '#ded4fb'));
  oval(ctx, 0, -7, 218, 47, '#ffffff5e');
  ctx.restore();
  for (const [x, y, scale, color, rotation, dir] of [
    [176, 328, 3.2, 4, -0.18, 1],
    [467, 320, 3.0, 2, 0.18, 3],
    [320, 365, 4.7, 3, -0.065, 2],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    paintBud(ctx, color, dir);
    ctx.restore();
  }
  for (const [x, y, scale, type] of [[127, 172, 1.4, 8], [506, 118, 1.8, 4], [565, 348, 1.2, 9]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((x - 320) / 850);
    ctx.scale(scale, scale);
    paintPower(ctx, type);
    ctx.restore();
  }
  ctx.translate(413, 425);
  ctx.scale(1.35, 1.35);
  paintBomb(ctx, 5, true);
  homeImage = ctx.canvas.toDataURL('image/webp', 0.92);
  return homeImage;
}
