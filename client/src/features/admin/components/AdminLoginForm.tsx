import { adminLoginSchema } from '@sahayasetu/shared';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, GlassCard } from '@/components/ui';
import { useAdminLoginMutation } from '@/features/admin/api/useAdminAuth';
import { ApiClientError } from '@/lib/api';
import { useToastStore } from '@/store/useToastStore';

export function AdminLoginForm() {
  const { t } = useTranslation();
  const showToast = useToastStore((state) => state.showToast);
  const loginMutation = useAdminLoginMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const parsed = adminLoginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setErrorMessage(firstIssue?.message ?? t('admin.login.genericError'));
      return;
    }

    loginMutation.mutate(parsed.data, {
      onSuccess: () => {
        showToast(t('admin.login.signedInToast'), 'success');
      },
      onError: (err) => {
        if (err instanceof ApiClientError) {
          setErrorMessage(err.message);
          return;
        }
        setErrorMessage(t('admin.login.genericError'));
      },
    });
  };

  return (
    <GlassCard className="mx-auto max-w-md space-y-5">
      <div className="flex items-start gap-3">
        <div className="rounded-button bg-primary/15 p-2.5 text-primary">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink">{t('admin.login.title')}</h2>
          <p className="mt-1 text-sm text-ink-muted">{t('admin.login.subtitle')}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="admin-email" className="block text-sm font-medium text-ink">
            {t('admin.login.emailLabel')}
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
            className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3.5 py-2 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
            {t('admin.login.passwordLabel')}
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
            className="min-h-[44px] w-full rounded-button border border-border-subtle bg-surface px-3.5 py-2 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-button border border-warning/40 bg-warning/10 px-3 py-2 text-sm text-ink"
          >
            {errorMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loginMutation.isPending}
        >
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          <span>
            {loginMutation.isPending ? t('admin.login.submitting') : t('admin.login.submit')}
          </span>
        </Button>
      </form>
    </GlassCard>
  );
}
