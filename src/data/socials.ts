/**
 * Redes y vídeos de Manu. Las cifras se actualizan solas al compilar (src/lib/stats.ts);
 * los valores de aquí son el respaldo si una red bloquea la consulta. Actualizarlos de vez en cuando.
 * Última revisión manual: 29/11/2026.
 */
export const SOCIALS = {
    tiktok: { name: 'TikTok', handle: '@manuuugzz', href: 'https://www.tiktok.com/@manuuugzz', followers: 760_800, likes: 4_300_000 },
    youtube: { name: 'YouTube', handle: '@manuugzz', href: 'https://www.youtube.com/@manuugzz', followers: 1_500 },
    instagram: { name: 'Instagram', handle: '@manugz_fitt', href: 'https://www.instagram.com/manugz_fitt/', followers: 1_294 },
} as const;

export type SocialId = keyof typeof SOCIALS;

/** Vídeos de YouTube destacados (los elige Manu). */
export const VIDEOS = [
    { id: 'qLOBvdtOD-A', title: 'La Forma Más Rápida De Ganar Músculo (Según La Ciencia)', views: 820 },
    { id: '2iybfjHODMc', title: 'Voy a conseguir mi sueño', views: 1_258 },
];

export const CONTACT_EMAIL = 'manu.gf.contact@gmail.com';
