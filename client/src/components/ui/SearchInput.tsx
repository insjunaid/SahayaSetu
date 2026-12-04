import { Search, X } from 'lucide-react';
import { useId, type InputHTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  value: string;
  onClear?: () => void;
  clearLabel?: string;
}

export function SearchInput({
  label,
  value,
  onClear,
  clearLabel,
  id,
  className,
  ...props
}: SearchInputProps) {
  const { t } = useTranslation();
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={inputId} className="text-xs font-medium text-ink-muted">
        {label}
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={value}
          className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface-elevated py-2 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted focus:border-primary"
          {...props}
        />
        {value.length > 0 && onClear ? (
          <button
            type="button"
            onClick={onClear}
            aria-label={clearLabel ?? t('common.clear')}
            className="absolute right-1 top-1/2 inline-flex min-h-[38px] min-w-[38px] -translate-y-1/2 items-center justify-center rounded-button text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
