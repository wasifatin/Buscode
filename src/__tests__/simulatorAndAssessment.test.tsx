import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppShell } from '@/components/layout/AppShell';
import { BuscodeProvider } from '@/features/progress/BuscodeContext';
import { BehaviorDecoderPage } from '@/pages/BehaviorDecoderPage';
import { FinalMissionPage } from '@/pages/FinalMissionPage';
import { SimulatorPage } from '@/pages/SimulatorPage';

function renderWithProvider(ui: React.ReactElement, route = '/simulator') {
  return render(
    <BuscodeProvider>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="*" element={<AppShell>{ui}</AppShell>} />
        </Routes>
      </MemoryRouter>
    </BuscodeProvider>
  );
}

describe('Simulator, Behavior Decoder, Final Mission & Bilingual Switching', () => {
  it('progresses through the bus simulator, handles wrong routes, and toggles Practice Mode', () => {
    renderWithProvider(<SimulatorPage />, '/simulator');

    expect(screen.getByText(/Scenario 1: Choosing the Right Bus/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /BUSCODE Sensor Hint/i })).toBeInTheDocument();

    // Switch to Practice Mode hides hint button
    fireEvent.click(screen.getByRole('button', { name: /Practice Mode/i }));
    expect(screen.queryByRole('button', { name: /BUSCODE Sensor Hint/i })).not.toBeInTheDocument();

    // Wrong bus choice shows educational feedback
    fireEvent.click(screen.getByRole('button', { name: /Route A-12/i }));
    expect(screen.getByText(/Course deviation/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Next$/i })).toBeDisabled();

    // Correct bus choice unlocks Next
    fireEvent.click(screen.getByRole('button', { name: /Route B-04/i }));
    expect(screen.getByText(/Target corridor locked/i)).toBeInTheDocument();

    const nextBtn = screen.getByRole('button', { name: /^Next$/i });
    expect(nextBtn).toBeEnabled();
    fireEvent.click(nextBtn);

    expect(screen.getByText(/Scenario 2: Safe Boarding Protocol/i)).toBeInTheDocument();
  });

  it('decodes human behavior scenarios and supports instant Bangla translation', () => {
    renderWithProvider(<BehaviorDecoderPage />, '/behavior');

    expect(screen.getByText(/Decoding the Unwritten Rules of Humanity/i)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /Social respect and care/i })
    );
    expect(screen.getByText(/Why Humans Behave This Way/i)).toBeInTheDocument();
    expect(screen.getByText(/Cultural Variation Note/i)).toBeInTheDocument();

    // Switch language to Bangla via topbar switcher
    fireEvent.click(screen.getByRole('button', { name: 'বাংলা' }));
    expect(screen.getByText(/মানবজাতির অলিখিত নিয়মগুলো বোঝা/i)).toBeInTheDocument();
  });

  it('evaluates all 7 unassisted Final Mission checkpoints accurately', () => {
    renderWithProvider(<FinalMissionPage />, '/final-mission');

    const correctPatterns = [
      /Line D-07/i,
      /Choose Bus Beta/i,
      /On the raised sidewalk/i,
      /Wait cleanly beside the steps/i,
      /State "Cultural Discovery Center"/i,
      /Pull your pack cleanly/i,
      /Call out politely to the conductor/i,
    ];

    correctPatterns.forEach((pattern, index) => {
      fireEvent.click(screen.getByRole('button', { name: pattern }));
      if (index < correctPatterns.length - 1) {
        fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
      }
    });

    fireEvent.click(screen.getByRole('button', { name: /Complete & Evaluate Mission/i }));
    expect(screen.getByText(/Arrival Confirmed: Cultural Discovery Center/i)).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
});
