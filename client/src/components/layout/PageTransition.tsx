import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useAppReducedMotion } from '@/hooks/useAppReducedMotion';
import { getPageVariants } from '@/lib/motion';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const reducedMotion = useAppReducedMotion();
  const variants = getPageVariants(reducedMotion);

  return (
    <motion.div initial="initial" animate="animate" variants={variants}>
      {children}
    </motion.div>
  );
}
