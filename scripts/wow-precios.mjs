// Actualiza wow/precios.json con el precio más bajo de la subasta de WoW Forever
// (mercado JcJ · Alianza · US) leyendo la página pública de cada objeto en wow.gg.
// Lo corre cada día .github/workflows/wow-precios.yml. Uso local: node scripts/wow-precios.mjs
import { readFile, writeFile } from 'node:fs/promises';

const ARCHIVO = new URL('../wow/precios.json', import.meta.url);
const MERCADO = 'PvP · Alliance · US';
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (n) => n.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function precio(item) {
  const url = `https://wow.gg/auction-house/forever/item/${item.id}/${slug(item.n)}`;
  const r = await fetch(url, { headers: { 'user-agent': 'wow-bis-precios/1.0 (actualización diaria)' } });
  if (!r.ok) throw new Error(`${r.status} en ${url}`);
  const html = await r.text();
  const i = html.indexOf(`>${MERCADO}<`);
  if (i < 0) return null; // el objeto no tiene fila para ese mercado: sin ofertas
  const fin = html.indexOf(' · US<', i + MERCADO.length + 2);
  const fila = html.slice(i, fin > 0 ? fin : i + 6000);
  const m = fila.match(/data-copper="(\d+)"/);
  return m ? Math.round(Number(m[1])) / 10000 : null;
}

const datos = JSON.parse(await readFile(ARCHIVO, 'utf8'));
let leidos = 0;
for (const item of datos.items) {
  try {
    item.min = await precio(item);
    leidos++;
  } catch (e) {
    console.warn(`No se pudo leer ${item.n}: ${e.message}. Queda el precio anterior.`);
  }
  await espera(1500);
}
if (leidos === 0) {
  console.error('No se leyó ningún precio; no se toca el archivo.');
  process.exit(1);
}
datos.actualizado = new Date().toISOString();
await writeFile(ARCHIVO, JSON.stringify(datos, null, 2) + '\n');
console.log(`Listo: ${leidos} de ${datos.items.length} precios leídos.`);
