// node preview.cjs [--size 48] [--probe x,y] sheet.png icon.svg ...
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { parseArgs } = require('node:util');
const { values, positionals: [out, ...icons] } = parseArgs({
  allowPositionals: true,
  options: { size: { type: 'string', default: '48' }, probe: { type: 'string', multiple: true, default: [] } }
});
const size = Number(values.size);
if (!out || !/\.png$/i.test(out) || !icons.length || !Number.isInteger(size) || size < 1 || size > 160) {
  throw Error('node preview.cjs [--size 48] [--probe x,y] sheet.png icon.svg ...');
}
const probes = values.probe.map(pair => {
  const xy = pair.split(',').map(Number);
  if (xy.length !== 2 || !xy.every(n => n >= 0 && n < 128)) throw Error('Probe coordinates use the 128 × 128 grid');
  return xy;
});
const runtime = path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node');
const sharp = require(require.resolve('sharp', { paths: [__dirname, process.cwd(), runtime] }));
const col = 200, row = size + 28, width = col * icons.length, height = 218 + row * 2;
const layers = [];
async function render(file, i) {
  const src = fs.readFileSync(file);
  const meta = await sharp(src).metadata();
  if (meta.format !== 'svg' || meta.width !== meta.height) throw Error(file + ' must be a square SVG');
  const raster = px => sharp(src, { density: Math.max(72, Math.ceil(72 * px / meta.width)) }).resize(px, px).ensureAlpha();
  const name = path.basename(file, path.extname(file));
  const label = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const title = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="26"><text x="100" y="18" fill="#54443e" font-family="sans-serif" font-size="14" text-anchor="middle">' + label + '</text></svg>';
  const thumb = await raster(size).png().toBuffer();
  const x = i * col, left = x + Math.floor((col - size) / 2);
  layers.push({ input: await raster(168).png().toBuffer(), left: x + 16, top: 14 },
    { input: Buffer.from(title), left: x, top: 185 },
    { input: thumb, left, top: 232 }, { input: thumb, left, top: 232 + row });
  const alpha = await raster(1024).extractChannel('alpha').raw().toBuffer();
  if (!alpha.some(Boolean)) throw Error(file + ' rendered empty');
  const edges = [];
  for (let j = 0; j < 1024; j++) edges.push(alpha[j], alpha[1023*1024+j], alpha[1024*j], alpha[1024*j+1023]);
  if (edges.some(Boolean)) console.warn(name + ' touches canvas edge, inspect for clipping');
  for (const [x, y] of probes) console.log(name, x, y, 'alpha', alpha[Math.floor(y*8)*1024 + Math.floor(x*8)]);
}
async function main() {
  const dark = await sharp({ create: { width, height: row, channels: 3, background: '#302e30' } }).png().toBuffer();
  layers.push({ input: dark, left: 0, top: height - row });
  for (const [i, file] of icons.entries()) await render(file, i);
  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).composite(layers).png().toFile(out);
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
