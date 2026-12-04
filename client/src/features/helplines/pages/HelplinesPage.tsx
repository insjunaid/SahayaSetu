import { EMERGENCY_NUMBER, TELE_MANAS_NUMBER, helplineCategorySchema } from '@sahayasetu/shared';
import { motion } from 'framer-motion';
import { HeartHandshake, Info, Phone } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Button, EmptyState, GlassCard } from '@/components/ui';
import { useHelplinesQuery } from '@/features/helplines/api/useHelplinesQuery';
import { FilterBar } from '@/features/helplines/components/FilterBar';
import { HelplineCard } from '@/features/helplines/components/HelplineCard';
import {
  DEFAULT_FILTERS,
  filterHelplines,
  type HelplineFilters,
} from '@/features/helplines/utils/filterHelplines';
import { useAppReducedMotion } from '@/hooks/useAppReducedMotion';
import { getStaggerContainerVariants, getStaggerItemVariants } from '@/lib/motion';

function readFiltersFromParams(params: URLSearchParams): HelplineFilters {
  const categoryRaw = params.get('category');
  const parsedCategory = categoryRaw ? helplineCategorySchema.safeParse(categoryRaw) : null;

  return {
    state: params.get('state') || DEFAULT_FILTERS.state,
    lang: params.get('lang') || DEFAULT_FILTERS.lang,
    is247: params.get('is247') === 'true',
    category: parsedCategory?.success ? parsedCategory.data : DEFAULT_FILTERS.category,
    q: params.get('q') || DEFAULT_FILTERS.q,
  };
}

function buildSearchParams(filters: HelplineFilters): URLSearchParams {
  const next = new URLSearchParams();
  if (filters.state !== DEFAULT_FILTERS.state) {
    next.set('state', filters.state);
  }
  if (filters.lang !== DEFAULT_FILTERS.lang) {
    next.set('lang', filters.lang);
  }
  if (filters.is247) {
    next.set('is247', 'true');
  }
  if (filters.category !== DEFAULT_FILTERS.category) {
    next.set('category', filters.category);
  }
  if (filters.q.trim().length > 0) {
    next.set('q', filters.q.trim());
  }
  return next;
}

export function HelplinesPage() {
  const { t } = useTranslation();
  const reducedMotion = useAppReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data } = useHelplinesQuery();

  const filters = useMemo(() => readFiltersFromParams(searchParams), [searchParams]);
  const [searchDraft, setSearchDraft] = useState(filters.q);

  useEffect(() => {
    setSearchDraft(filters.q);
  }, [filters.q]);

  useEffect(() => {
    const trimmedDraft = searchDraft.trim();
    if (trimmedDraft === filters.q.trim()) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setSearchParams(buildSearchParams({ ...filters, q: trimmedDraft }), { replace: true });
    }, 180);
    return () => {
      clearTimeout(timer);
    };
  }, [searchDraft, filters, setSearchParams]);

  const updateFilters = (patch: Partial<HelplineFilters>) => {
    const next = { ...filters, ...patch };
    setSearchParams(buildSearchParams(next), { replace: true });
  };

  const handleClearAll = () => {
    setSearchDraft('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const availableLanguages = useMemo(() => {
    const set = new Set<string>(['en', 'hi', 'kn']);
    for (const item of data.helplines) {
      for (const lang of item.languages) {
        set.add(lang);
      }
    }
    return Array.from(set);
  }, [data.helplines]);

  const filteredHelplines = useMemo(
    () => filterHelplines(data.helplines, filters),
    [data.helplines, filters],
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('helplines.title')}</h1>
        <p className="max-w-2xl text-base text-ink-muted">{t('helplines.subtitle')}</p>
      </header>

      <FilterBar
        filters={filters}
        searchDraft={searchDraft}
        availableLanguages={availableLanguages}
        resultCount={filteredHelplines.length}
        onSearchChange={setSearchDraft}
        onStateChange={(state) => {
          updateFilters({ state });
        }}
        onLangChange={(lang) => {
          updateFilters({ lang });
        }}
        onIs247Change={(is247) => {
          updateFilters({ is247 });
        }}
        onCategoryChange={(category) => {
          updateFilters({ category });
        }}
        onClearAll={handleClearAll}
      />

      {data.isFallback ? (
        <GlassCard
          padding="sm"
          className="flex items-start gap-2.5 border-primary/30 text-sm text-ink-muted"
          role="status"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{t('helplines.fallbackNotice')}</span>
        </GlassCard>
      ) : null}

      {filteredHelplines.length === 0 ? (
        <EmptyState
          title={t('helplines.emptyTitle')}
          description={t('helplines.emptyBody')}
          icon={<HeartHandshake className="h-10 w-10" aria-hidden="true" />}
          actions={
            <>
              <Button variant="secondary" onClick={handleClearAll}>
                {t('helplines.filters.clearAll')}
              </Button>
              <a
                href={`tel:${TELE_MANAS_NUMBER}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t('sos.callTeleManas')}</span>
              </a>
              <a
                href={`tel:${EMERGENCY_NUMBER}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-button bg-sos px-4 py-2 text-sm font-medium text-sos-foreground hover:bg-sos-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t('sos.call112')}</span>
              </a>
            </>
          }
        />
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getStaggerContainerVariants(reducedMotion)}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {filteredHelplines.map((helpline) => (
            <motion.div key={helpline.id} variants={getStaggerItemVariants(reducedMotion)}>
              <HelplineCard helpline={helpline} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
