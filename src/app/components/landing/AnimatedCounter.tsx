import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

type AnimatedCounterProps = {
    value: number;
    suffix: string;
};

export function AnimatedCounter({ value, suffix }: AnimatedCounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (!inView) return;

        let start = 0;
        const timer = setInterval(() => {
            start += Math.ceil(value / 60);

            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 30);

        return () => clearInterval(timer);
    }, [inView, value]);

    return (
        <div ref={ref}>
            {count.toLocaleString()}
            {suffix}
        </div>
    );
}