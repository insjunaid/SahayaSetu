import { LogOut, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, GlassCard, Skeleton } from '@/components/ui';
import { useAdminLogoutMutation, useAdminMeQuery } from '@/features/admin/api/useAdminAuth';
import { AdminAuditPanel } from '@/features/admin/components/AdminAuditPanel';
import { AdminContentPanel } from '@/features/admin/components/AdminContentPanel';
import { AdminHelplinesPanel } from '@/features/admin/components/AdminHelplinesPanel';
import { AdminLoginForm } from '@/features/admin/components/AdminLoginForm';
import { useToastStore } from '@/store/useToastStore';

type AdminSection = 'helplines' | 'content' | 'audit';

export function AdminApp() {
  const { t } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);
  const { data: adminUser, isLoading } = useAdminMeQuery();
  const logoutMutation = useAdminLogoutMutation();
  const [section, setSection] = useState<AdminSection>('helplines');

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        showToast(t('admin.session.signedOutToast'), 'info');
      },
    });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{t('admin.title')}</h1>
        <p className="max-w-2xl text-base text-ink-muted">{t('admin.subtitle')}</p>
      </header>

      {isLoading ? (
        <GlassCard className="mx-auto max-w-md space-y-3" aria-busy="true">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </GlassCard>
      ) : adminUser ? (
        <div className="space-y-6">
          <GlassCard className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-button bg-primary/15 p-2.5 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-ink">
                  {t('admin.session.signedInAs', { email: adminUser.email })}
                </p>
                <Badge variant="verified">
                  {t('admin.session.roleLabel', { role: adminUser.role })}
                </Badge>
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{t('admin.session.logout')}</span>
            </Button>
          </GlassCard>

          <nav className="flex flex-wrap gap-2" aria-label="Admin workspace sections">
            <button
              type="button"
              onClick={() => {
                setSection('helplines');
              }}
              className={`min-h-[44px] rounded-chip border px-4 py-2 text-sm font-medium transition-colors ${
                section === 'helplines'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border-subtle bg-surface text-ink hover:bg-surface-elevated'
              }`}
            >
              Helplines
            </button>
            <button
              type="button"
              onClick={() => {
                setSection('content');
              }}
              className={`min-h-[44px] rounded-chip border px-4 py-2 text-sm font-medium transition-colors ${
                section === 'content'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border-subtle bg-surface text-ink hover:bg-surface-elevated'
              }`}
            >
              Content (Myths, Tips, Stories, Articles, Quotes)
            </button>
            <button
              type="button"
              onClick={() => {
                setSection('audit');
              }}
              className={`min-h-[44px] rounded-chip border px-4 py-2 text-sm font-medium transition-colors ${
                section === 'audit'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border-subtle bg-surface text-ink hover:bg-surface-elevated'
              }`}
            >
              Audit Log &amp; Reports
            </button>
          </nav>

          {section === 'helplines' ? (
            <AdminHelplinesPanel enabled={Boolean(adminUser)} />
          ) : section === 'content' ? (
            <AdminContentPanel enabled={Boolean(adminUser)} />
          ) : (
            <AdminAuditPanel enabled={Boolean(adminUser)} />
          )}
        </div>
      ) : (
        <AdminLoginForm />
      )}
    </div>
  );
}

export default AdminApp;
