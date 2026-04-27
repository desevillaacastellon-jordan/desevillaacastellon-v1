#!/usr/bin/env node
/**
 * fetch-noticias.mjs
 * ─────────────────────────────────────────────────────────────────
 * Agregador de noticias del CD Castellón desde Marca.com
 *
 * ⚠ AVISO LEGAL: Este script actúa como agregador — extrae
 * título, extracto, fecha e imagen de referencia, pero los
 * artículos enlazan SIEMPRE a la fuente original (Marca.com).
 * No se republica contenido completo.
 *
 * Uso:
 *   node scripts/fetch-noticias.mjs
 *   node scripts/fetch-noticias.mjs --limit=10
 *   node scripts/fetch-noticias.mjs --dry-run
 *
 * Resultado: actualiza src/data/scraped.json
 * ─────────────────────────────────────────────────────────────────
 */

import { load } from 'cheerio';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, '..', 'src', 'data', 'scraped.json');
const SOURCE_URL = 'https://www.marca.com/futbol/castellon.html';

// ── Opciones de CLI ──────────────────────────────────────────────
const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const LIMIT = parseInt(args.find(a => a.startsWith('--limit='))?.split('=')[1] ?? '20');

// ── Helpers ──────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

function formatDate(rawDate) {
  if (!rawDate) return new Date().toISOString().split('T')[0];
  try {
    return new Date(rawDate).toISOString().split('T')[0];
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

function inferCategory(title = '', text = '') {
  const combined = (title + ' ' + text).toLowerCase();
  if (combined.match(/\b(gol|partido|victoria|derrota|empate|jornada|resultado|marc[oó]|juega|enfrent)/)) return 'Partido';
  if (combined.match(/\b(an[aá]lisis|t[aá]ctic|sistema|formaci[oó]n|estrat)/)) return 'Análisis';
  if (combined.match(/\b(opini[oó]n|editorial|reflexi[oó]n|debate)/)) return 'Opinión';
  if (combined.match(/\b(histori|record|recuerdo|temporada|a[ñn]o|pasado|fundaci[oó]n)/)) return 'Historia';
  if (combined.match(/\b(cantera|juvenil|cadete|filial|sub-?[0-9]|academia)/)) return 'Cantera';
  return 'Actualidad';
}

function readExisting() {
  if (!existsSync(OUTPUT_PATH)) return [];
  try {
    const raw = readFileSync(OUTPUT_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

// ── Scraper principal ─────────────────────────────────────────────
async function scrapeNoticias() {
  console.log(`\n🔍 Obteniendo noticias de: ${SOURCE_URL}`);
  console.log(`   Límite: ${LIMIT} artículos | Dry-run: ${DRY_RUN}\n`);

  const response = await fetch(SOURCE_URL, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; DeSevillaAstellon-Aggregator/1.0)',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'es-ES,es;q=0.9',
    },
  });

  if (!response.ok) {
    throw new Error(`❌ Error HTTP ${response.status} al acceder a ${SOURCE_URL}`);
  }

  const html = await response.text();
  const $ = load(html);

  const articulos = [];

  // ── Selectores múltiples (Marca cambia su estructura con frecuencia) ──
  const selectors = [
    'article.ue-c-cover-content',
    'article[class*="cover"]',
    '.ue-c-cover-content',
    'article',
    '.article-item',
    '[data-section="castellon"] article',
  ];

  let found = false;

  for (const selector of selectors) {
    const items = $(selector);
    if (items.length > 0) {
      console.log(`✅ Selector encontrado: "${selector}" → ${items.length} elementos`);
      found = true;

      items.each((i, el) => {
        if (articulos.length >= LIMIT) return false;

        const $el = $(el);

        // Título
        const title =
          $el.find('h2, h3, [class*="headline"], [class*="title"]').first().text().trim() ||
          $el.find('a').first().attr('title') ||
          '';

        if (!title || title.length < 10) return;

        // URL
        let href = $el.find('a').first().attr('href') || '';
        if (href && !href.startsWith('http')) {
          href = 'https://www.marca.com' + href;
        }
        if (!href) return;

        // Extracto
        const excerpt =
          $el.find('p, [class*="summary"], [class*="excerpt"], [class*="lead"]').first().text().trim() ||
          title;

        // Imagen
        const img =
          $el.find('img').first().attr('src') ||
          $el.find('img').first().attr('data-src') ||
          $el.find('[class*="image"] img').first().attr('src') ||
          '';

        // Fecha
        const rawDate =
          $el.find('time').first().attr('datetime') ||
          $el.find('[class*="date"], [class*="time"]').first().attr('datetime') ||
          $el.find('time').first().text().trim() ||
          '';

        const slug = slugify(title);
        const category = inferCategory(title, excerpt);

        articulos.push({
          id: Date.now() + i,
          title,
          slug,
          excerpt: excerpt.slice(0, 300),
          category,
          date: formatDate(rawDate),
          image: img || null,
          sourceUrl: href,
          author: 'Redacción De Sevilla a Castellón · vía Marca',
          readTime: Math.max(2, Math.ceil(excerpt.split(' ').length / 200)),
          featured: i < 2,
          scraped: true,
          scrapedAt: new Date().toISOString(),
        });
      });

      break; // Usamos el primer selector que funcione
    }
  }

  if (!found || articulos.length === 0) {
    // Fallback: buscar cualquier enlace relevante
    console.log('⚠️  Selectores de artículo no encontrados. Buscando enlaces relevantes...');
    $('a[href*="/castellon"]').each((i, el) => {
      if (articulos.length >= LIMIT) return false;
      const $el = $(el);
      const title = $el.text().trim();
      if (title.length < 15) return;
      const href = 'https://www.marca.com' + $el.attr('href');
      const slug = slugify(title);

      articulos.push({
        id: Date.now() + i,
        title,
        slug,
        excerpt: title,
        category: inferCategory(title),
        date: new Date().toISOString().split('T')[0],
        image: null,
        sourceUrl: href,
        author: 'Redacción De Sevilla a Castellón · vía Marca',
        readTime: 3,
        featured: false,
        scraped: true,
        scrapedAt: new Date().toISOString(),
      });
    });
  }

  return articulos;
}

// ── Merge con existentes (evita duplicados por slug) ──────────────
function mergeWithExisting(nuevos, existentes) {
  const existingSlugs = new Set(existentes.map(n => n.slug));
  const sinDuplicados = nuevos.filter(n => !existingSlugs.has(n.slug));
  console.log(`📦 Nuevos artículos sin duplicados: ${sinDuplicados.length}`);
  return [...sinDuplicados, ...existentes].slice(0, 100); // máximo 100 guardados
}

// ── Main ──────────────────────────────────────────────────────────
async function main() {
  try {
    const nuevos = await scrapeNoticias();

    if (nuevos.length === 0) {
      console.log('⚠️  No se encontraron artículos. Revisa los selectores o la URL.');
      return;
    }

    console.log(`\n📰 Artículos obtenidos: ${nuevos.length}`);
    nuevos.slice(0, 5).forEach((n, i) => {
      console.log(`  ${i + 1}. [${n.category}] ${n.title.slice(0, 70)}...`);
    });

    if (DRY_RUN) {
      console.log('\n⚡ Dry-run activado. No se guardó nada.');
      console.log(JSON.stringify(nuevos.slice(0, 2), null, 2));
      return;
    }

    const existentes = readExisting();
    const merged = mergeWithExisting(nuevos, existentes);

    writeFileSync(OUTPUT_PATH, JSON.stringify(merged, null, 2), 'utf-8');
    console.log(`\n✅ Guardado en: ${OUTPUT_PATH}`);
    console.log(`   Total en archivo: ${merged.length} artículos`);
    console.log('\n🔄 Reinicia el servidor Next.js para ver los cambios:\n   npm run dev\n');
  } catch (err) {
    console.error('\n❌ Error:', err.message);
    process.exit(1);
  }
}

main();
