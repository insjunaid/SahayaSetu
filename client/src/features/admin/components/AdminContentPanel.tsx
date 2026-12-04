import {
  adminArticleInputSchema,
  adminMythInputSchema,
  adminQuoteInputSchema,
  adminStoryInputSchema,
  adminTipInputSchema,
  contentStatusSchema,
  pickLocalizedText,
  tipCategorySchema,
  type ArticleDto,
  type LocalizedText,
  type MythFactDto,
  type QuoteDto,
  type StoryDto,
  type TipCategory,
  type TipDto,
} from '@sahayasetu/shared';
import { Archive, CheckCircle2, Pencil, Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, GlassCard, Modal, Skeleton } from '@/components/ui';
import {
  useAdminContentListQuery,
  useArchiveContentMutation,
  useCreateContentMutation,
  useUpdateContentMutation,
  type ContentDtoMap,
  type ContentKind,
} from '@/features/admin/api/useAdminContent';
import { ApiClientError } from '@/lib/api';
import { useToastStore } from '@/store/useToastStore';

interface AdminContentPanelProps {
  enabled: boolean;
}

const CONTENT_TABS: { kind: ContentKind; label: string }[] = [
  { kind: 'myths', label: 'Myths vs Facts' },
  { kind: 'tips', label: 'Tips' },
  { kind: 'stories', label: 'Stories' },
  { kind: 'articles', label: 'Articles' },
  { kind: 'quotes', label: 'Quotes' },
];

type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

interface ContentFormState {
  primaryEn: string;
  primaryHi: string;
  primaryKn: string;
  secondaryEn: string;
  secondaryHi: string;
  secondaryKn: string;
  extraText: string;
  metaText: string;
  category: TipCategory;
  contentWarning: boolean;
  order: string;
  status: ContentStatus;
}

function getItemSummary<K extends ContentKind>(
  kind: K,
  item: ContentDtoMap[K],
  lang: string,
): { title: string; subtitle: string; missingLangs: string[] } {
  const missing: string[] = [];
  const checkLocale = (text: LocalizedText) => {
    if (!text.hi?.trim() && !missing.includes('HI')) missing.push('HI');
    if (!text.kn?.trim() && !missing.includes('KN')) missing.push('KN');
  };

  switch (kind) {
    case 'myths': {
      const m = item as MythFactDto;
      checkLocale(m.myth);
      checkLocale(m.fact);
      return {
        title: pickLocalizedText(m.myth, lang),
        subtitle: pickLocalizedText(m.fact, lang),
        missingLangs: missing,
      };
    }
    case 'tips': {
      const tItem = item as TipDto;
      checkLocale(tItem.title);
      checkLocale(tItem.bodyMd);
      return {
        title: `${tItem.category}: ${pickLocalizedText(tItem.title, lang)}`,
        subtitle: pickLocalizedText(tItem.bodyMd, lang),
        missingLangs: missing,
      };
    }
    case 'stories': {
      const s = item as StoryDto;
      checkLocale(s.title);
      checkLocale(s.bodyMd);
      return {
        title: pickLocalizedText(s.title, lang),
        subtitle: `Reviewed by ${s.reviewedBy}${s.contentWarning ? ' · Content warning' : ''}`,
        missingLangs: missing,
      };
    }
    case 'articles': {
      const a = item as ArticleDto;
      checkLocale(a.title);
      checkLocale(a.bodyMd);
      return {
        title: `${pickLocalizedText(a.title, lang)} (${a.slug})`,
        subtitle: `${a.type} · ${pickLocalizedText(a.bodyMd, lang).slice(0, 90)}`,
        missingLangs: missing,
      };
    }
    case 'quotes': {
      const q = item as QuoteDto;
      checkLocale(q.text);
      return {
        title: pickLocalizedText(q.text, lang),
        subtitle: q.author ? `— ${q.author}` : 'Anonymous calm daily quote',
        missingLangs: missing,
      };
    }
  }
}

function createInitialFormState<K extends ContentKind>(
  kind: K,
  item: ContentDtoMap[K] | null,
): ContentFormState {
  if (!item) {
    return {
      primaryEn: '',
      primaryHi: '',
      primaryKn: '',
      secondaryEn: '',
      secondaryHi: '',
      secondaryKn: '',
      extraText: '',
      metaText: kind === 'stories' ? 'editorial-team' : kind === 'articles' ? 'GUIDE' : '',
      category: 'EXAM_STRESS',
      contentWarning: false,
      order: '0',
      status: kind === 'stories' ? 'DRAFT' : 'PUBLISHED',
    };
  }

  switch (kind) {
    case 'myths': {
      const m = item as MythFactDto;
      return {
        primaryEn: m.myth.en,
        primaryHi: m.myth.hi ?? '',
        primaryKn: m.myth.kn ?? '',
        secondaryEn: m.fact.en,
        secondaryHi: m.fact.hi ?? '',
        secondaryKn: m.fact.kn ?? '',
        extraText: m.sourceUrl ?? '',
        metaText: '',
        category: 'EXAM_STRESS',
        contentWarning: false,
        order: String(m.order),
        status: m.status,
      };
    }
    case 'tips': {
      const tItem = item as TipDto;
      return {
        primaryEn: tItem.title.en,
        primaryHi: tItem.title.hi ?? '',
        primaryKn: tItem.title.kn ?? '',
        secondaryEn: tItem.bodyMd.en,
        secondaryHi: tItem.bodyMd.hi ?? '',
        secondaryKn: tItem.bodyMd.kn ?? '',
        extraText: tItem.whenToSeekHelp?.en ?? '',
        metaText: '',
        category: tItem.category,
        contentWarning: false,
        order: String(tItem.order),
        status: tItem.status,
      };
    }
    case 'stories': {
      const s = item as StoryDto;
      return {
        primaryEn: s.title.en,
        primaryHi: s.title.hi ?? '',
        primaryKn: s.title.kn ?? '',
        secondaryEn: s.bodyMd.en,
        secondaryHi: s.bodyMd.hi ?? '',
        secondaryKn: s.bodyMd.kn ?? '',
        extraText: '',
        metaText: s.reviewedBy,
        category: 'EXAM_STRESS',
        contentWarning: s.contentWarning,
        order: '0',
        status: s.status,
      };
    }
    case 'articles': {
      const a = item as ArticleDto;
      return {
        primaryEn: a.title.en,
        primaryHi: a.title.hi ?? '',
        primaryKn: a.title.kn ?? '',
        secondaryEn: a.bodyMd.en,
        secondaryHi: a.bodyMd.hi ?? '',
        secondaryKn: a.bodyMd.kn ?? '',
        extraText: a.slug,
        metaText: a.type,
        category: 'EXAM_STRESS',
        contentWarning: false,
        order: '0',
        status: a.status,
      };
    }
    case 'quotes': {
      const q = item as QuoteDto;
      return {
        primaryEn: q.text.en,
        primaryHi: q.text.hi ?? '',
        primaryKn: q.text.kn ?? '',
        secondaryEn: '',
        secondaryHi: '',
        secondaryKn: '',
        extraText: q.author ?? '',
        metaText: '',
        category: 'EXAM_STRESS',
        contentWarning: false,
        order: '0',
        status: q.status,
      };
    }
  }
}

function toLocalized(en: string, hi: string, kn: string): LocalizedText {
  return {
    en: en.trim(),
    ...(hi.trim() ? { hi: hi.trim() } : {}),
    ...(kn.trim() ? { kn: kn.trim() } : {}),
  };
}

export function AdminContentPanel({ enabled }: AdminContentPanelProps) {
  const { i18n } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);

  const [kind, setKind] = useState<ContentKind>('myths');
  const listQuery = useAdminContentListQuery(kind, enabled);
  const createMutation = useCreateContentMutation(kind);
  const updateMutation = useUpdateContentMutation(kind);
  const archiveMutation = useArchiveContentMutation(kind);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentDtoMap[ContentKind] | null>(null);
  const [archivingItem, setArchivingItem] = useState<ContentDtoMap[ContentKind] | null>(null);
  const [formState, setFormState] = useState<ContentFormState>(() =>
    createInitialFormState('myths', null),
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [previewLang, setPreviewLang] = useState<'en' | 'hi' | 'kn'>('en');

  const items = listQuery.data ?? [];

  const openCreate = () => {
    setEditingItem(null);
    setFormState(createInitialFormState(kind, null));
    setFormError(null);
    setPreviewLang('en');
    setFormOpen(true);
  };

  const openEdit = (item: ContentDtoMap[ContentKind]) => {
    setEditingItem(item);
    setFormState(createInitialFormState(kind, item));
    setFormError(null);
    setPreviewLang('en');
    setFormOpen(true);
  };

  const handlePublish = (id: string) => {
    updateMutation.mutate(
      { id, input: { status: 'PUBLISHED' } },
      {
        onSuccess: () => {
          showToast('Published content item', 'success');
        },
        onError: (err) => {
          showToast(
            err instanceof ApiClientError ? err.message : 'Unable to publish item.',
            'warning',
          );
        },
      },
    );
  };

  const handleConfirmArchive = () => {
    if (!archivingItem) return;
    archiveMutation.mutate(archivingItem.id, {
      onSuccess: () => {
        setArchivingItem(null);
        showToast('Content archived cleanly', 'info');
      },
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const primary = toLocalized(formState.primaryEn, formState.primaryHi, formState.primaryKn);
    const secondary = toLocalized(
      formState.secondaryEn,
      formState.secondaryHi,
      formState.secondaryKn,
    );

    let payload: Record<string, unknown>;
    let parseResult;

    switch (kind) {
      case 'myths':
        payload = {
          myth: primary,
          fact: secondary,
          sourceUrl: formState.extraText,
          order: Number(formState.order),
          status: formState.status,
        };
        parseResult = adminMythInputSchema.safeParse(payload);
        break;
      case 'tips':
        payload = {
          category: formState.category,
          title: primary,
          bodyMd: secondary,
          whenToSeekHelp: formState.extraText.trim() ? { en: formState.extraText.trim() } : null,
          order: Number(formState.order),
          status: formState.status,
        };
        parseResult = adminTipInputSchema.safeParse(payload);
        break;
      case 'stories':
        payload = {
          title: primary,
          bodyMd: secondary,
          contentWarning: formState.contentWarning,
          reviewedBy: formState.metaText,
          status: formState.status,
        };
        parseResult = adminStoryInputSchema.safeParse(payload);
        break;
      case 'articles':
        payload = {
          slug: formState.extraText,
          title: primary,
          bodyMd: secondary,
          type: formState.metaText,
          status: formState.status,
        };
        parseResult = adminArticleInputSchema.safeParse(payload);
        break;
      case 'quotes':
        payload = {
          text: primary,
          author: formState.extraText,
          status: formState.status,
        };
        parseResult = adminQuoteInputSchema.safeParse(payload);
        break;
    }

    if (!parseResult.success) {
      setFormError(parseResult.error.issues[0]?.message ?? 'Please review content fields.');
      return;
    }

    const validatedInput = parseResult.data as never;
    if (editingItem) {
      updateMutation.mutate(
        { id: editingItem.id, input: validatedInput },
        {
          onSuccess: () => {
            setFormOpen(false);
            showToast('Content updated and logged', 'success');
          },
          onError: (err) => {
            setFormError(err instanceof ApiClientError ? err.message : 'Unable to save changes.');
          },
        },
      );
      return;
    }

    createMutation.mutate(validatedInput, {
      onSuccess: () => {
        setFormOpen(false);
        showToast('Content created and logged', 'success');
      },
      onError: (err) => {
        setFormError(err instanceof ApiClientError ? err.message : 'Unable to create item.');
      },
    });
  };

  const hasSecondaryText = kind !== 'quotes';
  const primaryLabel = kind === 'myths' ? 'Myth' : kind === 'quotes' ? 'Quote text' : 'Title';
  const secondaryLabel = kind === 'myths' ? 'Fact' : 'Body (Markdown)';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Content type switcher">
          {CONTENT_TABS.map((tab) => (
            <button
              key={tab.kind}
              type="button"
              role="tab"
              aria-selected={kind === tab.kind}
              onClick={() => {
                setKind(tab.kind);
              }}
              className={`min-h-[44px] rounded-chip border px-4 py-2 text-sm font-medium transition-colors ${
                kind === tab.kind
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border-subtle bg-surface text-ink hover:bg-surface-elevated'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Button type="button" variant="primary" onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add item</span>
        </Button>
      </div>

      {listQuery.isLoading ? (
        <Skeleton className="h-44 w-full" />
      ) : (
        <GlassCard className="space-y-3">
          {items.map((item) => {
            const summary = getItemSummary(kind, item, i18n.language);
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-button border border-border-subtle bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-ink">{summary.title}</span>
                    <Badge variant={item.status === 'PUBLISHED' ? 'verified' : 'stale'}>
                      {item.status}
                    </Badge>
                    {summary.missingLangs.length > 0 ? (
                      <Badge variant="default">Missing {summary.missingLangs.join('/')}</Badge>
                    ) : null}
                  </div>
                  <p className="line-clamp-2 text-sm text-ink-muted">{summary.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.status === 'DRAFT' ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        handlePublish(item.id);
                      }}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Publish</span>
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      openEdit(item);
                    }}
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>
                  {item.status !== 'ARCHIVED' ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setArchivingItem(item);
                      }}
                    >
                      <Archive className="h-4 w-4" aria-hidden="true" />
                      <span>Archive</span>
                    </Button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </GlassCard>
      )}

      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
        }}
        title={editingItem ? `Edit ${kind}` : `Add ${kind}`}
        description="Provide English text and Hindi/Kannada translations. Preview before publishing."
      >
        <form
          onSubmit={handleSubmit}
          className="max-h-[70vh] space-y-4 overflow-y-auto pr-1"
          noValidate
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <label htmlFor="content-p-en" className="text-xs font-medium text-ink">
                {primaryLabel} (EN) *
              </label>
              <textarea
                id="content-p-en"
                rows={2}
                value={formState.primaryEn}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, primaryEn: e.target.value }));
                }}
                className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="content-p-hi" className="text-xs font-medium text-ink">
                {primaryLabel} (HI)
              </label>
              <textarea
                id="content-p-hi"
                rows={2}
                value={formState.primaryHi}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, primaryHi: e.target.value }));
                }}
                className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="content-p-kn" className="text-xs font-medium text-ink">
                {primaryLabel} (KN)
              </label>
              <textarea
                id="content-p-kn"
                rows={2}
                value={formState.primaryKn}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, primaryKn: e.target.value }));
                }}
                className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
              />
            </div>
          </div>

          {hasSecondaryText ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <label htmlFor="content-s-en" className="text-xs font-medium text-ink">
                  {secondaryLabel} (EN) *
                </label>
                <textarea
                  id="content-s-en"
                  rows={3}
                  value={formState.secondaryEn}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, secondaryEn: e.target.value }));
                  }}
                  className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="content-s-hi" className="text-xs font-medium text-ink">
                  {secondaryLabel} (HI)
                </label>
                <textarea
                  id="content-s-hi"
                  rows={3}
                  value={formState.secondaryHi}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, secondaryHi: e.target.value }));
                  }}
                  className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="content-s-kn" className="text-xs font-medium text-ink">
                  {secondaryLabel} (KN)
                </label>
                <textarea
                  id="content-s-kn"
                  rows={3}
                  value={formState.secondaryKn}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, secondaryKn: e.target.value }));
                  }}
                  className="w-full rounded-button border border-border-subtle bg-surface p-2 text-sm text-ink"
                />
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {kind === 'tips' ? (
              <div className="space-y-1">
                <label htmlFor="content-tip-cat" className="text-xs font-medium text-ink">
                  Category
                </label>
                <select
                  id="content-tip-cat"
                  value={formState.category}
                  onChange={(e) => {
                    setFormState((prev) => ({
                      ...prev,
                      category: e.target.value as TipCategory,
                    }));
                  }}
                  className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
                >
                  {tipCategorySchema.options.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="space-y-1">
              <label htmlFor="content-status" className="text-xs font-medium text-ink">
                Status
              </label>
              <select
                id="content-status"
                value={formState.status}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, status: e.target.value as ContentStatus }));
                }}
                className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
              >
                {contentStatusSchema.options.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {kind === 'myths' || kind === 'articles' || kind === 'tips' || kind === 'quotes' ? (
              <div className="space-y-1">
                <label htmlFor="content-extra" className="text-xs font-medium text-ink">
                  {kind === 'myths'
                    ? 'Source URL (optional)'
                    : kind === 'articles'
                      ? 'Article slug *'
                      : kind === 'tips'
                        ? 'When to seek help (EN)'
                        : 'Author (optional)'}
                </label>
                <input
                  id="content-extra"
                  value={formState.extraText}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, extraText: e.target.value }));
                  }}
                  className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <label htmlFor="content-reviewer" className="text-xs font-medium text-ink">
                  Reviewed by *
                </label>
                <input
                  id="content-reviewer"
                  value={formState.metaText}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, metaText: e.target.value }));
                  }}
                  className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
                />
              </div>
            )}
          </div>

          {kind === 'stories' ? (
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={formState.contentWarning}
                onChange={(e) => {
                  setFormState((prev) => ({ ...prev, contentWarning: e.target.checked }));
                }}
                className="h-4 w-4 rounded border-border-subtle"
              />
              <span>Show content-warning gate before reading</span>
            </label>
          ) : null}

          <div className="rounded-button border border-border-subtle bg-surface p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink">Preview in 3 languages</span>
              <div className="flex gap-1">
                {(['en', 'hi', 'kn'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => {
                      setPreviewLang(lang);
                    }}
                    className={`rounded-chip px-2.5 py-0.5 text-xs font-medium uppercase ${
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
            <p className="text-sm font-semibold text-ink">
              {pickLocalizedText(
                toLocalized(
                  formState.primaryEn || 'Preview title',
                  formState.primaryHi,
                  formState.primaryKn,
                ),
                previewLang,
              )}
            </p>
            {hasSecondaryText ? (
              <p className="text-xs text-ink-muted">
                {pickLocalizedText(
                  toLocalized(
                    formState.secondaryEn || 'Preview details',
                    formState.secondaryHi,
                    formState.secondaryKn,
                  ),
                  previewLang,
                )}
              </p>
            ) : null}
          </div>

          {formError ? (
            <p
              role="alert"
              className="rounded-button border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-ink"
            >
              {formError}
            </p>
          ) : null}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setFormOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              Save
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(archivingItem)}
        onClose={() => {
          setArchivingItem(null);
        }}
        title="Archive content item?"
        description="Archived items no longer appear on public pages while preserving audit history."
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setArchivingItem(null);
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="sos"
            onClick={handleConfirmArchive}
            disabled={archiveMutation.isPending}
          >
            Confirm archive
          </Button>
        </div>
      </Modal>
    </div>
  );
}
