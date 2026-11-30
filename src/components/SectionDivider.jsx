import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SectionDivider = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-20px' });

    return (
        <div ref={ref} className="flex items-center justify-center py-8">
            <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-[1px] flex-1 max-w-xs origin-left"
                style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 0, 60, 0.5), transparent)'
                }}
            />
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5, type: 'spring' }}
                className="w-2 h-2 bg-[#ff003c] rounded-full mx-4 shadow-[0_0_15px_rgba(255,0,60,0.8)]"
            />
            <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-[1px] flex-1 max-w-xs origin-right"
                style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 0, 60, 0.5), transparent)'
                }}
            />
        </div>
    );
};

export default SectionDivider;

