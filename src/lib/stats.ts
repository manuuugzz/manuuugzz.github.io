/**
 * Cifras en vivo de las redes, leídas AL COMPILAR (la web sigue siendo estática).
 * Si una consulta falla (bloqueo, cambio de formato, sin red), se usa el valor de respaldo de
 * src/data/socials.ts y la compilación sigue. Un despliegue diario (.github/workflows/deploy.yml)
 * las mantiene al día.
 */
import { SOCIALS, VIDEOS, type SocialId } from '@/data/socials';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

async function getText(url: string, headers: Record<string, string> = {}): Promise<string | null> {
    try {
        const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'es-ES,es;q=0.9', ...headers }, signal: AbortSignal.timeout(8000) });
        return res.ok ? await res.text() : null;
    } catch {
        return null;
    }
}

/** "1,5 K" / "1,5 mil" / "1.294" / "1,294" → número. */
function parseCount(raw: string): number | null {
    const m = raw.trim().match(/^([\d.,]+)\s*(K|mil|M|millones)?/i);
    if (!m) return null;
    const [, num, unit] = m;
    const mult = !unit ? 1 : /^(K|mil)$/i.test(unit) ? 1_000 : 1_000_000;
    // Con unidad, la coma o el punto son decimales; sin unidad, separadores de miles.
    const value = unit ? parseFloat(num.replace(',', '.')) : parseInt(num.replace(/[.,]/g, ''), 10);
    return Number.isFinite(value) ? Math.round(value * mult) : null;
}

async function tiktok() {
    const html = await getText(SOCIALS.tiktok.href);
    const followers = html?.match(/"followerCount":(\d+)/)?.[1];
    const likes = html?.match(/"heartCount":(\d+)/)?.[1];
    return { followers: followers ? +followers : null, likes: likes ? +likes : null };
}

async function youtube() {
    const html = await getText(`${SOCIALS.youtube.href}/about`, { Cookie: 'SOCS=CAI' });
    const raw = html?.match(/"subscriberCountText":"([^"]+)"/)?.[1];
    return { followers: raw ? parseCount(raw) : null };
}

async function instagram() {
    // Instagram responde con la ficha pública a un agente sencillo; al de navegador completo le pide iniciar sesión.
    const html = await getText(SOCIALS.instagram.href, { 'User-Agent': 'Mozilla/5.0' });
    const raw = html?.match(/([\d.,]+)\s*(?:Followers|seguidores)/)?.[1];
    return { followers: raw ? parseCount(raw) : null };
}

async function videoViews(id: string) {
    const html = await getText(`https://www.youtube.com/watch?v=${id}`, { Cookie: 'SOCS=CAI' });
    const views = html?.match(/"viewCount":"(\d+)"/)?.[1];
    return views ? +views : null;
}

export interface Stats {
    followers: Record<SocialId, number>;
    tiktokLikes: number;
    totalFollowers: number;
    videos: { id: string; title: string; views: number }[];
}

let cached: Promise<Stats> | null = null;

/** Se calcula una sola vez por compilación aunque lo usen varias páginas. */
export function getStats(): Promise<Stats> {
    cached ??= (async () => {
        const [tt, yt, ig, views] = await Promise.all([tiktok(), youtube(), instagram(), Promise.all(VIDEOS.map((v) => videoViews(v.id)))]);
        const followers = {
            tiktok: tt.followers ?? SOCIALS.tiktok.followers,
            youtube: yt.followers ?? SOCIALS.youtube.followers,
            instagram: ig.followers ?? SOCIALS.instagram.followers,
        };
        const live = { tiktok: tt.followers !== null, youtube: yt.followers !== null, instagram: ig.followers !== null };
        console.log('[stats] en vivo:', JSON.stringify(live), '→', JSON.stringify(followers));
        return {
            followers,
            tiktokLikes: tt.likes ?? SOCIALS.tiktok.likes,
            totalFollowers: followers.tiktok + followers.youtube + followers.instagram,
            videos: VIDEOS.map((v, i) => ({ ...v, views: views[i] ?? v.views })),
        };
    })();
    return cached;
}

/** 760800 → "+760K"; 4300000 → "+4,3M"; 1294 → "+1,2K"; 820 → "+800". Redondeo hacia abajo (nunca inflar). */
export function formatCount(n: number): string {
    const fmt = (v: number) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
    if (n >= 1_000_000) return `+${fmt(Math.floor(n / 100_000) / 10)}M`;
    if (n >= 100_000) return `+${Math.floor(n / 1_000)}K`;
    if (n >= 1_000) return `+${fmt(Math.floor(n / 100) / 10)}K`;
    if (n >= 100) return `+${Math.floor(n / 100) * 100}`;
    return `${n}`;
}
