import {
  adminHelplineInputSchema,
  helplineCategorySchema,
  helplineStatusSchema,
  pickLocalizedText,
  type AdminHelplineInput,
  type HelplineCategory,
  type HelplineDto,
  type HelplineStatus,
} from '@sahayasetu/shared';
import { useEffect, useState, type FormEvent } from 'react';
import { Badge, Button, Modal } from '@/components/ui';

interface AdminHelplineFormModalProps {
  open: boolean;
  initialHelpline: HelplineDto | null;
  isSubmitting: boolean;
  submitError: string | null;
  onClose: () => void;
  onSubmit: (input: AdminHelplineInput) => void;
}

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

interface FormState {
  slug: string;
  nameEn: string;
  nameHi: string;
  nameKn: string;
  descEn: string;
  descHi: string;
  descKn: string;
  phonePrimary: string;
  phoneAltCsv: string;
  website: string;
  category: HelplineCategory;
  is24x7: boolean;
  hoursText: string;
  languagesCsv: string;
  statesCsv: string;
  operatedBy: string;
  sourceUrl: string;
  lastVerifiedAt: string;
  status: HelplineStatus;
  priority: string;
}

function createInitialState(initial: HelplineDto | null): FormState {
  if (!initial) {
    return {
      slug: '',
      nameEn: '',
      nameHi: '',
      nameKn: '',
      descEn: '',
      descHi: '',
      descKn: '',
      phonePrimary: '',
      phoneAltCsv: '',
      website: '',
      category: 'GENERAL',
      is24x7: true,
      hoursText: '24/7',
      languagesCsv: 'en, hi, kn',
      statesCsv: 'ALL',
      operatedBy: '',
      sourceUrl: '',
      lastVerifiedAt: getTodayDateString(),
      status: 'NEEDS_REVIEW',
      priority: '10',
    };
  }
  return {
    slug: initial.slug,
    nameEn: initial.name.en,
    nameHi: initial.name.hi ?? '',
    nameKn: initial.name.kn ?? '',
    descEn: initial.description.en,
    descHi: initial.description.hi ?? '',
    descKn: initial.description.kn ?? '',
    phonePrimary: initial.phonePrimary,
    phoneAltCsv: initial.phoneAlt.join(', '),
    website: initial.website ?? '',
    category: initial.category,
    is24x7: initial.is24x7,
    hoursText: initial.hoursText ?? '',
    languagesCsv: initial.languages.join(', '),
    statesCsv: initial.states.join(', '),
    operatedBy: initial.operatedBy,
    sourceUrl: initial.sourceUrl,
    lastVerifiedAt: initial.lastVerifiedAt.slice(0, 10),
    status: initial.status,
    priority: String(initial.priority),
  };
}

function splitCsv(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminHelplineFormModal({
  open,
  initialHelpline,
  isSubmitting,
  submitError,
  onClose,
  onSubmit,
}: AdminHelplineFormModalProps) {
  const [form, setForm] = useState<FormState>(() => createInitialState(initialHelpline));
  const [validationError, setValidationError] = useState<string | null>(null);
  const [previewLang, setPreviewLang] = useState<'en' | 'hi' | 'kn'>('en');

  useEffect(() => {
    if (open) {
      setForm(createInitialState(initialHelpline));
      setValidationError(null);
      setPreviewLang('en');
    }
  }, [open, initialHelpline]);

  const missingTranslations: string[] = [];
  if (!form.nameHi.trim() || !form.descHi.trim()) missingTranslations.push('HI');
  if (!form.nameKn.trim() || !form.descKn.trim()) missingTranslations.push('KN');

  const previewName = pickLocalizedText(
    {
      en: form.nameEn || 'Helpline name',
      ...(form.nameHi.trim() ? { hi: form.nameHi.trim() } : {}),
      ...(form.nameKn.trim() ? { kn: form.nameKn.trim() } : {}),
    },
    previewLang,
  );
  const previewDesc = pickLocalizedText(
    {
      en: form.descEn || 'Helpline description',
      ...(form.descHi.trim() ? { hi: form.descHi.trim() } : {}),
      ...(form.descKn.trim() ? { kn: form.descKn.trim() } : {}),
    },
    previewLang,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);

    const parsed = adminHelplineInputSchema.safeParse({
      slug: form.slug,
      name: {
        en: form.nameEn,
        ...(form.nameHi.trim() ? { hi: form.nameHi.trim() } : {}),
        ...(form.nameKn.trim() ? { kn: form.nameKn.trim() } : {}),
      },
      description: {
        en: form.descEn,
        ...(form.descHi.trim() ? { hi: form.descHi.trim() } : {}),
        ...(form.descKn.trim() ? { kn: form.descKn.trim() } : {}),
      },
      phonePrimary: form.phonePrimary,
      phoneAlt: splitCsv(form.phoneAltCsv),
      website: form.website,
      category: form.category,
      is24x7: form.is24x7,
      hoursText: form.hoursText,
      languages: splitCsv(form.languagesCsv),
      states: splitCsv(form.statesCsv),
      operatedBy: form.operatedBy,
      sourceUrl: form.sourceUrl,
      lastVerifiedAt: form.lastVerifiedAt,
      status: form.status,
      priority: Number(form.priority),
    });

    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setValidationError(issue?.message ?? 'Please review the highlighted helpline fields.');
      return;
    }

    onSubmit(parsed.data);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialHelpline ? 'Edit helpline' : 'Add verified helpline'}
      description="Official source URL and last verified date are required. Preview EN/HI/KN before publishing."
    >
      <form
        onSubmit={handleSubmit}
        className="max-h-[70vh] space-y-4 overflow-y-auto pr-1"
        noValidate
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="hl-slug" className="text-xs font-medium text-ink">
              Slug
            </label>
            <input
              id="hl-slug"
              value={form.slug}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, slug: e.target.value }));
              }}
              placeholder="tele-manas"
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-phone" className="text-xs font-medium text-ink">
              Primary phone (digits, +, -, spaces; e.g. 1800-599-0019)
            </label>
            <input
              id="hl-phone"
              value={form.phonePrimary}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, phonePrimary: e.target.value }));
              }}
              placeholder="14416"
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="hl-source" className="text-xs font-medium text-ink">
              Official Source URL (required)
            </label>
            <input
              id="hl-source"
              type="url"
              value={form.sourceUrl}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, sourceUrl: e.target.value }));
              }}
              placeholder="https://telemanas.mohfw.gov.in/"
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-verified-date" className="text-xs font-medium text-ink">
              Last Verified Date (required)
            </label>
            <input
              id="hl-verified-date"
              type="date"
              value={form.lastVerifiedAt}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, lastVerifiedAt: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="hl-name-en" className="text-xs font-medium text-ink">
              Name (EN) *
            </label>
            <input
              id="hl-name-en"
              value={form.nameEn}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, nameEn: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-name-hi" className="text-xs font-medium text-ink">
              Name (HI)
            </label>
            <input
              id="hl-name-hi"
              value={form.nameHi}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, nameHi: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-name-kn" className="text-xs font-medium text-ink">
              Name (KN)
            </label>
            <input
              id="hl-name-kn"
              value={form.nameKn}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, nameKn: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="hl-desc-en" className="text-xs font-medium text-ink">
              Description (EN) *
            </label>
            <textarea
              id="hl-desc-en"
              rows={2}
              value={form.descEn}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, descEn: e.target.value }));
              }}
              className="w-full rounded-button border border-border-subtle bg-surface p-2.5 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-desc-hi" className="text-xs font-medium text-ink">
              Description (HI)
            </label>
            <textarea
              id="hl-desc-hi"
              rows={2}
              value={form.descHi}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, descHi: e.target.value }));
              }}
              className="w-full rounded-button border border-border-subtle bg-surface p-2.5 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-desc-kn" className="text-xs font-medium text-ink">
              Description (KN)
            </label>
            <textarea
              id="hl-desc-kn"
              rows={2}
              value={form.descKn}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, descKn: e.target.value }));
              }}
              className="w-full rounded-button border border-border-subtle bg-surface p-2.5 text-sm text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="hl-category" className="text-xs font-medium text-ink">
              Category
            </label>
            <select
              id="hl-category"
              value={form.category}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  category: e.target.value as HelplineCategory,
                }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            >
              {helplineCategorySchema.options.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-status" className="text-xs font-medium text-ink">
              Status
            </label>
            <select
              id="hl-status"
              value={form.status}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  status: e.target.value as HelplineStatus,
                }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            >
              {helplineStatusSchema.options.map((statusOption) => (
                <option key={statusOption} value={statusOption}>
                  {statusOption}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-operated-by" className="text-xs font-medium text-ink">
              Operated by *
            </label>
            <input
              id="hl-operated-by"
              value={form.operatedBy}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, operatedBy: e.target.value }));
              }}
              placeholder="MoHFW, Govt. of India"
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="hl-languages" className="text-xs font-medium text-ink">
              Languages (CSV)
            </label>
            <input
              id="hl-languages"
              value={form.languagesCsv}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, languagesCsv: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="hl-states" className="text-xs font-medium text-ink">
              States (CSV or ALL)
            </label>
            <input
              id="hl-states"
              value={form.statesCsv}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, statesCsv: e.target.value }));
              }}
              className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.is24x7}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, is24x7: e.target.checked }));
                }}
                className="h-4 w-4 rounded border-border-subtle"
              />
              <span>24/7 Service</span>
            </label>
          </div>
        </div>

        <div className="rounded-button border border-border-subtle bg-surface p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">Preview in 3 languages</span>
            <div className="flex items-center gap-1.5">
              {missingTranslations.length > 0 ? (
                <Badge variant="stale">Missing: {missingTranslations.join(', ')}</Badge>
              ) : (
                <Badge variant="verified">EN/HI/KN complete</Badge>
              )}
              {(['en', 'hi', 'kn'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setPreviewLang(lang);
                  }}
                  className={`rounded-chip px-2.5 py-1 text-xs font-medium uppercase ${
                    previewLang === lang
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-surface-elevated text-ink-muted'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm font-semibold text-ink">{previewName}</p>
          <p className="text-xs text-ink-muted">{previewDesc}</p>
        </div>

        {validationError || submitError ? (
          <p
            role="alert"
            className="rounded-button border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-ink"
          >
            {validationError ?? submitError}
          </p>
        ) : null}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : initialHelpline ? 'Save changes' : 'Create helpline'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
