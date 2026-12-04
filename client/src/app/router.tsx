import { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { BreathePage } from '@/features/breathe/pages/BreathePage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { HelplinesPage } from '@/features/helplines/pages/HelplinesPage';
import { MythsPage } from '@/features/learn/pages/MythsPage';
import { StoriesPage } from '@/features/learn/pages/StoriesPage';
import { SupportAFriendPage } from '@/features/learn/pages/SupportAFriendPage';
import { MoodPage } from '@/features/mood/pages/MoodPage';
import { AboutPage } from '@/features/settings/pages/AboutPage';
import { PrivacyPage } from '@/features/settings/pages/PrivacyPage';
import { SettingsPage } from '@/features/settings/pages/SettingsPage';
import { TipsPage } from '@/features/tips/pages/TipsPage';

const AdminApp = lazy(() => import('@/features/admin/AdminApp'));

function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <GlassCard className="mx-auto max-w-2xl space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{t('common.pages.notFound.title')}</h1>
        <p className="mt-2 text-base text-ink-muted">{t('common.pages.notFound.subtitle')}</p>
      </div>
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center rounded-button bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
      >
        {t('common.pages.notFound.backHome')}
      </Link>
    </GlassCard>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/helplines" element={<HelplinesPage />} />
          <Route path="/breathe" element={<BreathePage />} />
          <Route path="/mood" element={<MoodPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/learn/myths" element={<MythsPage />} />
          <Route path="/learn/stories" element={<StoriesPage />} />
          <Route path="/learn/support-a-friend" element={<SupportAFriendPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route
            path="/admin/*"
            element={
              <Suspense
                fallback={
                  <GlassCard className="mx-auto max-w-md space-y-3" aria-busy="true">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-11 w-full" />
                    <Skeleton className="h-11 w-full" />
                  </GlassCard>
                }
              >
                <AdminApp />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
