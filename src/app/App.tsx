import { MotionConfig } from 'motion/react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '@/app/routes';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { BuscodeProvider } from '@/features/progress/BuscodeContext';

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BuscodeProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </BuscodeProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
export default App;
