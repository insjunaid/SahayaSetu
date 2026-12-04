import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { EmergencyStrip } from '@/components/layout/EmergencyStrip';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileTabBar } from '@/components/layout/MobileTabBar';
import { OfflineStatusBanner } from '@/components/layout/OfflineStatusBanner';
import { PageTransition } from '@/components/layout/PageTransition';
import { SosFab } from '@/components/sos/SosFab';

export function RootLayout() {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t('common.skipToContent')}
      </a>
      <EmergencyStrip />
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-content flex-1 px-4 py-6 sm:py-8">
        <OfflineStatusBanner />
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <MobileTabBar />
      <SosFab />
    </div>
  );
}
