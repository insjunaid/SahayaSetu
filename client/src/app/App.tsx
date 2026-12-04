import { AppProviders } from '@/app/providers';
import { AppRouter } from '@/app/router';
import { SwUpdateWatcher } from '@/components/pwa/SwUpdateWatcher';
import { ToastViewport } from '@/components/ui/ToastViewport';

export function App() {
  return (
    <AppProviders>
      <AppRouter />
      <SwUpdateWatcher />
      <ToastViewport />
    </AppProviders>
  );
}

export default App;
