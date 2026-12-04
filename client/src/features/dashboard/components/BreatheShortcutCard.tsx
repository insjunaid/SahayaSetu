import { ArrowRight, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { GlassCard } from '@/components/ui';
import { cn } from '@/lib/cn';

interface BreatheShortcutCardProps {
  className?: string;
}

export function BreatheShortcutCard({ className }: BreatheShortcutCardProps) {
  const { t } = useTranslation();

  return (
    <GlassCard
      className={cn(
        'flex flex-col justify-between gap-4 bg-gradient-to-br from-primary/10 via-mint/15 to-sky/15',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Wind className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-ink">{t('dashboard.breatheCard.title')}</h2>
          <p className="text-sm text-ink-muted">{t('dashboard.breatheCard.body')}</p>
        </div>
      </div>

      <Link
        to="/breathe"
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-button bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
      >
        <span>{t('dashboard.breatheCard.cta')}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </GlassCard>
  );
}
