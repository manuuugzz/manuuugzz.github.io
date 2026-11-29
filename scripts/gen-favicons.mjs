/**
 * Genera los iconos de la pestaña a partir de la foto de Manu (src/assets/manu.jpg):
 * favicon redondo de 32 y 192 px (fondo transparente) y el icono de iPhone de 180 px (cuadrado:
 * iOS ya le redondea las esquinas). Encuadre centrado en la cabeza y la espalda.
 * Uso: node scripts/gen-favicons.mjs
 */
import sharp from 'sharp';

const SRC = 'src/assets/manu.jpg';
// Recorte cuadrado (en la foto de 1200 px) centrado en Manu para que se reconozca en tamaño pequeño.
const CROP = { left: 240, top: 270, width: 600, height: 600 };

const circle = (size) =>
    Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`);

async function round(size, out) {
    await sharp(SRC)
        .extract(CROP)
        .resize(size, size)
        .composite([{ input: circle(size), blend: 'dest-in' }])
        .png()
        .toFile(out);
}

await round(32, 'public/favicon-32.png');
await round(192, 'public/icon-192.png');
await sharp(SRC).extract(CROP).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('ok');
