import type { CSSProperties } from 'react';
import styles from './ring.module.css';

export interface RingProps {
    /** Color del anillo. Por defecto, el acento de la marca (`--brand-accent`). */
    color?: string;
    /** Diámetro exterior en píxeles. */
    size?: number;
    className?: string;
    /**
     * Giro de la sombra: "loop" (en bucle), "once" (una vuelta) o "none" (anillo liso, sin sombra).
     * El giro es horario. Con prefers-reduced-motion queda quieto.
     */
    spin?: 'loop' | 'once' | 'none';
    /** Segundos por vuelta. */
    duration?: number;
    /** Opacidad máxima de la sombra (0–1). */
    intensity?: number;
    /** Color de la sombra que gira. */
    shadowColor?: string;
    /** "front" = degradado largo por delante y corte detrás; "back" = cola que se desvanece detrás. */
    fade?: 'front' | 'back';
    /** Pausa el giro (por ejemplo, para lanzarlo al entrar en pantalla). */
    paused?: boolean;
}

/** Radio y grosor en el viewBox de 14 × 14 (r + trazo/2 = 7: llena el cuadro sin recortarse). */
const R = 5.8;
const STROKE = 2.4;
/** Borde interior del anillo en % del radio exterior: la máscara deja ver la sombra solo sobre el trazo. */
const INNER = ((R - STROKE / 2) / 7) * 100;
const RING_MASK = `radial-gradient(closest-side, transparent ${INNER}%, black ${INNER + 1}%, black 98%, transparent 100%)`;

function shadowGradient(fade: 'front' | 'back', color: string, intensity: number) {
    const pct = Math.round(Math.min(1, Math.max(0, intensity)) * 100);
    const shade = `color-mix(in srgb, ${color} ${pct}%, transparent)`;
    return fade === 'front'
        ? `conic-gradient(from 0deg, transparent 0deg, ${shade} 30deg, transparent 210deg 360deg)`
        : `conic-gradient(from 0deg, transparent 0deg 150deg, ${shade} 330deg, transparent 360deg)`;
}

/**
 * Mi huella: un anillo perfecto, como una "o" de trazo algo más grueso. Firma sutil, sin nombre.
 * Decorativo (oculto a lectores de pantalla). Si enlaza a algo, el enlace lleva su propio aria-label.
 */
export default function Ring({
    color = 'var(--brand-accent, #2f7bff)',
    size = 14,
    className,
    spin = 'loop',
    duration = 3,
    intensity = 0.6,
    shadowColor = '#0a0a0a',
    fade = 'front',
    paused = false,
}: RingProps) {
    return (
        <span aria-hidden className={[styles.ring, className].filter(Boolean).join(' ')} style={{ width: size, height: size }}>
            <svg focusable="false" width={size} height={size} viewBox="0 0 14 14" fill="none" className={styles.svg}>
                <circle cx="7" cy="7" r={R} stroke={color} strokeWidth={STROKE} />
            </svg>
            {spin !== 'none' && (
                // Sombra en degradado cónico recortada a la forma del anillo con una máscara radial.
                <span
                    className={styles.shadow}
                    style={
                        {
                            background: shadowGradient(fade, shadowColor, intensity),
                            maskImage: RING_MASK,
                            WebkitMaskImage: RING_MASK,
                            '--ring-duration': `${duration}s`,
                            '--ring-iterations': spin === 'once' ? 1 : 'infinite',
                            animationPlayState: paused ? 'paused' : 'running',
                        } as CSSProperties
                    }
                />
            )}
        </span>
    );
}
