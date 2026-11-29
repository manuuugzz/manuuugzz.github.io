import type { CSSProperties } from 'react';
import Ring, { type RingProps } from './Ring';
import styles from './divider-pulse.module.css';

export interface DividerPulseProps {
    /** Color del anillo y del destello. Por defecto, el acento de la marca (`--brand-accent`). */
    color?: string;
    /** Color de la línea base. Por defecto, el color del texto al 12 %. */
    lineColor?: string;
    /**
     * "pulse" = cada 5 s sale del anillo un destello que recorre la línea y se apaga (el que uso).
     * "breathe" = junto al anillo la línea engorda y se ilumina, ida y vuelta.
     */
    animation?: 'pulse' | 'breathe';
    /** Props del anillo central (por defecto, liso: el movimiento lo lleva la línea). */
    ring?: Omit<RingProps, 'color'>;
    className?: string;
}

function Side({ side, animation }: { side: 'left' | 'right'; animation: 'pulse' | 'breathe' }) {
    return (
        <div className={styles.side} style={{ '--dir': side === 'left' ? 'to left' : 'to right' } as CSSProperties}>
            <span className={styles.base} />
            {animation === 'breathe' ? (
                <span className={styles.breathe} />
            ) : (
                <span className={[styles.pulse, side === 'left' ? styles.pulseLeft : styles.pulseRight].join(' ')} />
            )}
        </div>
    );
}

/** Filete con mi anillo en el centro y la línea animada desde él hacia los extremos. Para el pie de las webs. */
export default function DividerPulse({
    color = 'var(--brand-accent, #2f7bff)',
    lineColor = 'color-mix(in srgb, currentColor 12%, transparent)',
    animation = 'pulse',
    ring = { spin: 'none' },
    className,
}: DividerPulseProps) {
    const vars = {
        '--line': lineColor,
        '--glow': `color-mix(in srgb, ${color} 60%, transparent)`,
    } as CSSProperties;
    return (
        <div aria-hidden className={[styles.divider, className].filter(Boolean).join(' ')} style={vars}>
            <Side side="left" animation={animation} />
            <span className={styles.center}>
                <Ring color={color} {...ring} />
            </span>
            <Side side="right" animation={animation} />
        </div>
    );
}
