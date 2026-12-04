let context: CanvasRenderingContext2D | null = null;
const glyphs = new Map<string, Uint8Array>();

export function unicodeGlyph(char: string, size: number): Uint8Array {
  const key = `${size}:${char}`;
  const cached = glyphs.get(key);
  if (cached) return cached;

  context ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const ctx = context;
  ctx.canvas.width = size;
  ctx.canvas.height = size;
  ctx.font = `${size - 1}px "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(char, size / 2, size / 2, size);

  const rgba = ctx.getImageData(0, 0, size, size).data;
  const bits = new Uint8Array(size * size);
  for (let i = 0; i < bits.length; i++) bits[i] = rgba[i * 4 + 3] >= 96 ? 1 : 0;
  glyphs.set(key, bits);
  return bits;
}
