import { RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, Chip, GlassCard, SearchInput, Select, Toggle } from '@/components/ui';
import {
  HELPLINE_CATEGORIES,
  INDIAN_STATES_AND_UTS,
  hasActiveFilters,
  type HelplineFilters,
} from '@/features/helplines/utils/filterHelplines';

interface FilterBarProps {
  filters: HelplineFilters;
  searchDraft: string;
  availableLanguages: readonly string[];
  resultCount: number;
  onSearchChange: (value: string) => void;
  onStateChange: (state: string) => void;
  onLangChange: (lang: string) => void;
  onIs247Change: (is247: boolean) => void;
  onCategoryChange: (category: HelplineFilters['category']) => void;
  onClearAll: () => void;
}

export function FilterBar({
  filters,
  searchDraft,
  availableLanguages,
  resultCount,
  onSearchChange,
  onStateChange,
  onLangChange,
  onIs247Change,
  onCategoryChange,
  onClearAll,
}: FilterBarProps) {
  const { t } = useTranslation();

  const stateOptions = [
    { value: 'ALL', label: t('helplines.allIndia') },
    ...INDIAN_STATES_AND_UTS.map((state) => ({ value: state, label: state })),
  ];

  const categoryOptions = [
    { value: 'ALL', label: t('helplines.filters.allCategories') },
    ...HELPLINE_CATEGORIES.map((category) => ({
      value: category,
      label: t(`helplines.categories.${category}`),
    })),
  ];

  const active = hasActiveFilters(filters) || searchDraft.trim().length > 0;

  return (
    <GlassCard padding="sm" className="sticky top-[72px] z-20 space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <SearchInput
          label={t('helplines.filters.searchLabel')}
          placeholder={t('helplines.filters.searchPlaceholder')}
          clearLabel={t('helplines.filters.clearSearch')}
          value={searchDraft}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
          onClear={() => {
            onSearchChange('');
          }}
          className="md:col-span-5"
        />

        <Select
          label={t('helplines.filters.stateLabel')}
          options={stateOptions}
          value={filters.state}
          onChange={(event) => {
            onStateChange(event.target.value);
          }}
          className="md:col-span-4"
        />

        <Select
          label={t('helplines.filters.categoryLabel')}
          options={categoryOptions}
          value={filters.category}
          onChange={(event) => {
            onCategoryChange(event.target.value as HelplineFilters['category']);
          }}
          className="md:col-span-3"
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-border-subtle pt-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink-muted">
            {t('helplines.filters.languageLabel')}:
          </span>
          <Chip
            selected={filters.lang === 'ALL'}
            onClick={() => {
              onLangChange('ALL');
            }}
          >
            {t('helplines.filters.allLanguages')}
          </Chip>
          {availableLanguages.map((code) => (
            <Chip
              key={code}
              selected={filters.lang === code}
              onClick={() => {
                onLangChange(code);
              }}
            >
              {t(`helplines.languageNames.${code}`, { defaultValue: code.toUpperCase() })}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Toggle
            checked={filters.is247}
            onChange={onIs247Change}
            label={t('helplines.filters.only247')}
          />

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-ink-muted" aria-live="polite">
              {t('helplines.filters.resultCount', { count: resultCount })}
            </span>
            {active ? (
              <Button variant="ghost" size="sm" onClick={onClearAll}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('helplines.filters.clearAll')}</span>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
