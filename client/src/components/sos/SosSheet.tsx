import { EMERGENCY_NUMBER, TELE_MANAS_NUMBER } from '@sahayasetu/shared';
import { ArrowRight, Phone, Wind } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Modal } from '@/components/ui/Modal';

interface SosSheetProps {
  open: boolean;
  onClose: () => void;
}

export function SosSheet({ open, onClose }: SosSheetProps) {
  const { t } = useTranslation();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t('sos.title')}
      description={t('sos.lead')}
      variant="sheet"
    >
      <div className="flex flex-col gap-3">
        <a
          href={`tel:${EMERGENCY_NUMBER}`}
          className="flex min-h-[52px] items-center justify-between gap-3 rounded-button bg-sos px-4 py-3 text-sos-foreground shadow-sm transition-colors hover:bg-sos-hover"
        >
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <div className="font-semibold">{t('sos.call112')}</div>
              <div className="text-xs opacity-90">{t('sos.call112Sub')}</div>
            </div>
          </div>
          <span className="font-heading text-lg font-bold">{EMERGENCY_NUMBER}</span>
        </a>

        <a
          href={`tel:${TELE_MANAS_NUMBER}`}
          className="flex min-h-[52px] items-center justify-between gap-3 rounded-button bg-primary px-4 py-3 text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
        >
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <div className="font-semibold">{t('sos.callTeleManas')}</div>
              <div className="text-xs opacity-90">{t('sos.callTeleManasSub')}</div>
            </div>
          </div>
          <span className="font-heading text-lg font-bold">{TELE_MANAS_NUMBER}</span>
        </a>

        <Link
          to="/breathe"
          onClick={onClose}
          className="glass-surface flex min-h-[48px] items-center justify-between rounded-button px-4 py-3 font-medium text-ink transition-colors hover:bg-surface-elevated"
        >
          <span className="flex items-center gap-2.5">
            <Wind className="h-5 w-5 text-primary" aria-hidden="true" />
            <span>{t('sos.breatheLink')}</span>
          </span>
          <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
        </Link>

        <Link
          to="/helplines"
          onClick={onClose}
          className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t('sos.allHelplinesLink')}
        </Link>

        <p className="border-t border-border-subtle pt-3 text-center text-xs text-ink-muted">
          {t('common.disclaimer')}
        </p>
      </div>
    </Modal>
  );
}
