import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '@/app/routes';
import { BuscodeProvider } from '@/features/progress/BuscodeContext';
import { createDefaultState, loadProgressState, saveProgressState } from '@/lib/storage';

function renderAppAt(initialRoute: string) {
  return render(
    <BuscodeProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </BuscodeProvider>
  );
}

describe('Full BUSCODE Application Routes & End-to-End Flows', () => {
  it('navigates from Landing Page to Mission Briefing and onto Explorer Dashboard', async () => {
    renderAppAt('/');

    expect(
      screen.getByRole('heading', { name: /Humanity is not as simple as it looks/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Begin First Contact/i })[0]);

    expect(
      await screen.findByRole('heading', { name: /First Contact \/ Mission Briefing/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Passenger \(Passenger\)|^Passenger$/i }));
    expect(
      screen.getByText(/A human riding inside a vehicle who is not steering it/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Accept Mission/i }));

    expect(
      await screen.findByRole('heading', { name: /Welcome, Explorer\./i })
    ).toBeInTheDocument();

    expect(loadProgressState().briefingAccepted).toBe(true);
    expect(
      screen.getByRole('heading', { level: 3, name: /Understanding Transportation/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Recognizing the Bus System/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Learning the Journey/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Decoding Human Behavior/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Independent Mission/i })
    ).toBeInTheDocument();
  });

  it('displays truthful Mission Report results and supports resetting progress in Settings', async () => {
    const completedState = createDefaultState('en', 'zero');
    completedState.briefingAccepted = true;
    completedState.completedModules = ['transportation', 'bus-system', 'journey'];
    completedState.exploredBusParts = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];
    completedState.simulator.completed = true;
    completedState.simulator.bestAccuracy = 100;
    completedState.behavior.completedScenarioIds = [
      'behavior-a',
      'behavior-b',
      'behavior-c',
      'behavior-d',
      'behavior-e',
    ];
    completedState.finalMission = {
      completed: true,
      score: 100,
      answers: {
        'fm-1': { selectedOptionId: 'fm1-b', isCorrect: true, conceptTag: 'Bus Line Identification' },
      },
      completedAt: '2026-11-29T00:00:00.000Z',
    };
    saveProgressState(completedState);

    renderAppAt('/report');

    expect(
      await screen.findByRole('heading', { name: /Human Civilization: Understood\./i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Earth Transit Envoy/i).length).toBeGreaterThan(0);

    // Open decision review
    fireEvent.click(screen.getByRole('button', { name: /Review Mission Decisions/i }));
    expect(screen.getByText(/Step 01 \/ Identify Bus Line/i)).toBeInTheDocument();

    // Navigate to Settings via navigation link and reset progress
    fireEvent.click(screen.getAllByRole('link', { name: /Settings/i })[0]);
    expect(
      await screen.findByRole('heading', { name: /System & Learning Preferences/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset Mission Progress/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Confirm Reset/i }));

    expect(loadProgressState().briefingAccepted).toBe(false);
    expect(loadProgressState().completedModules).toEqual([]);
  });

  it('opens the mobile navigation drawer and handles unknown 404 routes cleanly', async () => {
    renderAppAt('/dashboard');

    await screen.findByRole('heading', { name: /Welcome, Explorer\./i });
    fireEvent.click(screen.getByRole('button', { name: /^Menu$/i }));
    expect(await screen.findByText(/BUSCODE — Menu/i)).toBeInTheDocument();

    renderAppAt('/unknown-sector-route');
    expect(
      await screen.findByRole('heading', { name: /Signal Outside Earth-01 Route/i })
    ).toBeInTheDocument();
  });
});
