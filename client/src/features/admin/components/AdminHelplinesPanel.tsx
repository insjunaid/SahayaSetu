import {
  isHelplineStale,
  pickLocalizedText,
  type AdminHelplineInput,
  type HelplineDto,
  type HelplineStatus,
} from '@sahayasetu/shared';
import { AlertTriangle, CheckCircle2, ExternalLink, Pencil, Plus, ShieldOff } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, GlassCard, Modal, SearchInput, Skeleton } from '@/components/ui';
import {
  useAdminHelplinesQuery,
  useAdminStaleHelplinesQuery,
  useCreateHelplineMutation,
  useDeactivateHelplineMutation,
  useUpdateHelplineMutation,
  useVerifyHelplineMutation,
} from '@/features/admin/api/useAdminHelplines';
import { AdminHelplineFormModal } from '@/features/admin/components/AdminHelplineFormModal';
import { ApiClientError } from '@/lib/api';
import { useToastStore } from '@/store/useToastStore';

interface AdminHelplinesPanelProps {
  enabled: boolean;
}

function getMissingTranslations(helpline: HelplineDto): string[] {
  const missing: string[] = [];
  if (!helpline.name.hi?.trim() || !helpline.description.hi?.trim()) missing.push('HI');
  if (!helpline.name.kn?.trim() || !helpline.description.kn?.trim()) missing.push('KN');
  return missing;
}

export function AdminHelplinesPanel({ enabled }: AdminHelplinesPanelProps) {
  const { i18n } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);

  const helplinesQuery = useAdminHelplinesQuery(enabled);
  const staleQuery = useAdminStaleHelplinesQuery(enabled);
  const createMutation = useCreateHelplineMutation();
  const updateMutation = useUpdateHelplineMutation();
  const verifyMutation = useVerifyHelplineMutation();
  const deactivateMutation = useDeactivateHelplineMutation();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | HelplineStatus>('ALL');
  const [formOpen, setFormOpen] = useState(false);
  const [editingHelpline, setEditingHelpline] = useState<HelplineDto | null>(null);
  const [deactivatingHelpline, setDeactivatingHelpline] = useState<HelplineDto | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const helplines = useMemo(() => helplinesQuery.data ?? [], [helplinesQuery.data]);
  const staleHelplines = useMemo(() => staleQuery.data ?? [], [staleQuery.data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return helplines.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        item.slug.toLowerCase().includes(q) ||
        item.phonePrimary.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.operatedBy.toLowerCase().includes(q)
      );
    });
  }, [helplines, search, statusFilter]);

  const activeCount = helplines.filter((h) => h.status === 'ACTIVE').length;
  const reviewCount = helplines.filter((h) => h.status === 'NEEDS_REVIEW').length;

  const handleOpenCreate = () => {
    setFormError(null);
    setEditingHelpline(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (helpline: HelplineDto) => {
    setFormError(null);
    setEditingHelpline(helpline);
    setFormOpen(true);
  };

  const handleFormSubmit = (input: AdminHelplineInput) => {
    setFormError(null);
    if (editingHelpline) {
      updateMutation.mutate(
        { id: editingHelpline.id, input },
        {
          onSuccess: () => {
            setFormOpen(false);
            showToast('Helpline updated and recorded in audit log', 'success');
          },
          onError: (err) => {
            setFormError(err instanceof ApiClientError ? err.message : 'Unable to save helpline.');
          },
        },
      );
      return;
    }

    createMutation.mutate(input, {
      onSuccess: () => {
        setFormOpen(false);
        showToast('Helpline created and recorded in audit log', 'success');
      },
      onError: (err) => {
        setFormError(err instanceof ApiClientError ? err.message : 'Unable to create helpline.');
      },
    });
  };

  const handleVerifyToday = (helpline: HelplineDto) => {
    verifyMutation.mutate(helpline.id, {
      onSuccess: () => {
        showToast(`Verified ${helpline.phonePrimary} today`, 'success');
      },
      onError: (err) => {
        showToast(
          err instanceof ApiClientError ? err.message : 'Unable to mark helpline verified.',
          'warning',
        );
      },
    });
  };

  const handleConfirmDeactivate = () => {
    if (!deactivatingHelpline) {
      return;
    }
    deactivateMutation.mutate(deactivatingHelpline.id, {
      onSuccess: () => {
        setDeactivatingHelpline(null);
        showToast('Helpline deactivated cleanly', 'info');
      },
    });
  };

  if (helplinesQuery.isLoading) {
    return (
      <div className="space-y-3" aria-busy="true">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <GlassCard padding="sm" className="space-y-1">
          <p className="text-xs text-ink-muted">Active helplines</p>
          <p className="text-2xl font-semibold text-ink">{String(activeCount)}</p>
        </GlassCard>
        <GlassCard padding="sm" className="space-y-1">
          <p className="text-xs text-ink-muted">Needs review</p>
          <p className="text-2xl font-semibold text-ink">{String(reviewCount)}</p>
        </GlassCard>
        <GlassCard padding="sm" className="space-y-1">
          <p className="text-xs text-ink-muted">Stale (&gt;180 days)</p>
          <p className="text-2xl font-semibold text-ink">{String(staleHelplines.length)}</p>
        </GlassCard>
      </div>

      {staleHelplines.length > 0 ? (
        <GlassCard className="border-warning/40 bg-warning/5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <AlertTriangle className="h-4 w-4 text-warning" aria-hidden="true" />
            <span>Stale verification queue (&gt;180 days)</span>
          </div>
          <ul className="space-y-2">
            {staleHelplines.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-border-subtle bg-surface px-3 py-2 text-sm"
              >
                <div>
                  <span className="font-medium text-ink">
                    {pickLocalizedText(item.name, i18n.language)}
                  </span>{' '}
                  <span className="text-ink-muted">
                    ({item.phonePrimary}) — Last verified: {item.lastVerifiedAt.slice(0, 10)}
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    handleVerifyToday(item);
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Mark verified today</span>
                </Button>
              </li>
            ))}
          </ul>
        </GlassCard>
      ) : null}

      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-end gap-2">
            <SearchInput
              label="Search helplines"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              onClear={() => {
                setSearch('');
              }}
              placeholder="Search name, number, or operator"
              className="w-full sm:w-72"
            />
            <select
              aria-label="Filter by helpline status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'ALL' | HelplineStatus);
              }}
              className="min-h-[44px] rounded-button border border-border-subtle bg-surface px-3 text-sm text-ink"
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="NEEDS_REVIEW">NEEDS_REVIEW</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </div>
          <Button type="button" variant="primary" onClick={handleOpenCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add helpline</span>
          </Button>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const stale = isHelplineStale(item.lastVerifiedAt);
            const missingLangs = getMissingTranslations(item);
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-button border border-border-subtle bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-ink">
                      {pickLocalizedText(item.name, i18n.language)}
                    </span>
                    <Badge variant={item.status === 'ACTIVE' ? 'verified' : 'stale'}>
                      {item.status}
                    </Badge>
                    {stale ? <Badge variant="stale">Stale (&gt;180d)</Badge> : null}
                    {missingLangs.length > 0 ? (
                      <Badge variant="default">Missing {missingLangs.join('/')}</Badge>
                    ) : null}
                  </div>
                  <p className="text-sm text-ink-muted">
                    {item.phonePrimary} · {item.category} · Verified{' '}
                    {item.lastVerifiedAt.slice(0, 10)} ({item.verifiedBy})
                  </p>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    <span>Source</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      handleVerifyToday(item);
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Mark verified today</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      handleOpenEdit(item);
                    }}
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Edit</span>
                  </Button>
                  {item.status !== 'INACTIVE' ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setDeactivatingHelpline(item);
                      }}
                    >
                      <ShieldOff className="h-4 w-4" aria-hidden="true" />
                      <span>Deactivate</span>
                    </Button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <AdminHelplineFormModal
        open={formOpen}
        initialHelpline={editingHelpline}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        submitError={formError}
        onClose={() => {
          setFormOpen(false);
        }}
        onSubmit={handleFormSubmit}
      />

      <Modal
        open={Boolean(deactivatingHelpline)}
        onClose={() => {
          setDeactivatingHelpline(null);
        }}
        title="Deactivate helpline?"
        description="This marks the helpline INACTIVE so it is hidden from public directory search while preserving audit history."
      >
        <div className="space-y-4">
          <p className="text-sm text-ink">
            {deactivatingHelpline?.name.en} ({deactivatingHelpline?.phonePrimary})
          </p>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setDeactivatingHelpline(null);
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="sos"
              onClick={handleConfirmDeactivate}
              disabled={deactivateMutation.isPending}
            >
              Confirm deactivate
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
