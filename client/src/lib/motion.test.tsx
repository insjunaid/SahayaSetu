import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { PageTransition } from '@/components/layout/PageTransition';
import {
  getCardInteractionProps,
  getPageVariants,
  getStaggerContainerVariants,
} from '@/lib/motion';
import { useSettingsStore } from '@/store/useSettingsStore';

describe('motion utilities & reduced-motion handling', () => {
  beforeEach(() => {
    useSettingsStore.getState().resetSettings();
  });

  it('uses fade + 8px slide when motion is allowed and opacity-only when reduced', () => {
    const standard = getPageVariants(false);
    expect(standard.initial).toMatchObject({ opacity: 0, y: 8 });
    expect(standard.animate).toMatchObject({ opacity: 1, y: 0 });

    const reduced = getPageVariants(true);
    expect(reduced.initial).toEqual({ opacity: 0 });
    expect(reduced.animate).not.toHaveProperty('y');
  });

  it('disables stagger delay and card hover lift when reduced motion is enabled', () => {
    const staggerReduced = getStaggerContainerVariants(true);
    expect(staggerReduced.visible).toMatchObject({ transition: { delayChildren: 0 } });
    expect(getCardInteractionProps(true)).toEqual({});
    expect(getCardInteractionProps(false)).toHaveProperty('whileHover');
  });

  it('renders PageTransition content cleanly under reduced motion setting', () => {
    useSettingsStore.getState().setReducedMotion('reduce');
    render(
      <PageTransition>
        <p>Calm content</p>
      </PageTransition>,
    );
    expect(screen.getByText('Calm content')).toBeInTheDocument();
  });
});
