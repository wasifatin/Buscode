import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { LandingPage } from '@/pages/LandingPage';

const MissionBriefing = lazy(() =>
  import('@/pages/MissionBriefing').then((m) => ({ default: m.MissionBriefing }))
);
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const LearningPage = lazy(() =>
  import('@/pages/LearningPage').then((m) => ({ default: m.LearningPage }))
);
const SimulatorPage = lazy(() =>
  import('@/pages/SimulatorPage').then((m) => ({ default: m.SimulatorPage }))
);
const BehaviorDecoderPage = lazy(() =>
  import('@/pages/BehaviorDecoderPage').then((m) => ({ default: m.BehaviorDecoderPage }))
);
const FinalMissionPage = lazy(() =>
  import('@/pages/FinalMissionPage').then((m) => ({ default: m.FinalMissionPage }))
);
const MissionReportPage = lazy(() =>
  import('@/pages/MissionReportPage').then((m) => ({ default: m.MissionReportPage }))
);
const SettingsPage = lazy(() =>
  import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function TelemetrySkeleton() {
  return (
    <div className="min-h-[45dvh] flex flex-col gap-4 animate-pulse py-6" aria-busy="true">
      <div className="h-5 w-44 rounded-lg bg-[#10221B]" />
      <div className="h-10 w-80 max-w-full rounded-xl bg-[#10221B]" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div className="h-44 rounded-2xl bg-[#0B1713] border border-[rgba(150,190,170,0.12)]" />
        <div className="h-44 rounded-2xl bg-[#0B1713] border border-[rgba(150,190,170,0.12)]" />
      </div>
    </div>
  );
}

function WithShell({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      <Suspense fallback={<TelemetrySkeleton />}>{children}</Suspense>
    </AppShell>
  );
}

export function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#07110E] p-8">
          <TelemetrySkeleton />
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/briefing" element={<MissionBriefing />} />

        <Route
          path="/dashboard"
          element={
            <WithShell>
              <DashboardPage />
            </WithShell>
          }
        />
        <Route path="/learn" element={<Navigate to="/learn/transportation" replace />} />
        <Route
          path="/learn/:stageId"
          element={
            <WithShell>
              <LearningPage />
            </WithShell>
          }
        />
        <Route
          path="/simulator"
          element={
            <WithShell>
              <SimulatorPage />
            </WithShell>
          }
        />
        <Route
          path="/behavior"
          element={
            <WithShell>
              <BehaviorDecoderPage />
            </WithShell>
          }
        />
        <Route
          path="/final-mission"
          element={
            <WithShell>
              <FinalMissionPage />
            </WithShell>
          }
        />
        <Route
          path="/report"
          element={
            <WithShell>
              <MissionReportPage />
            </WithShell>
          }
        />
        <Route
          path="/settings"
          element={
            <WithShell>
              <SettingsPage />
            </WithShell>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
